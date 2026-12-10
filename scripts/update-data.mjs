import fs from 'fs';

const DATA_PATH = 'data.json';
const SOURCES_PATH = 'scripts/sources.json';
const today = new Date().toISOString().slice(0, 10);
const ALLOWED_HOSTS = new Set(['api.github.com','github.com','huggingface.co','news.google.com']);

function readJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }
function writeJson(p, v) { fs.writeFileSync(p, JSON.stringify(v, null, 2) + '\n'); }
function norm(s) { return String(s || '').trim().toLowerCase(); }
function uniqBy(arr, keyFn) {
  const seen = new Set(); const out = [];
  for (const x of arr) { const k = keyFn(x); if (seen.has(k)) continue; seen.add(k); out.push(x); }
  return out;
}
function decodeXml(s='') {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
}
function stripTags(s='') { return decodeXml(String(s)).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); }
function isAllowedUrl(u) {
  try {
    const x = new URL(u);
    return x.protocol === 'https:' && ALLOWED_HOSTS.has(x.hostname);
  } catch { return false; }
}
async function fetchWithTimeout(url, options={}, ms=15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...options, signal: ctrl.signal }); }
  finally { clearTimeout(t); }
}
async function fetchJson(url, headers={}) {
  if (!isAllowedUrl(url)) throw new Error(`blocked_url:${url}`);
  const h = { 'User-Agent': 'skills-hub-updater', 'Accept': 'application/vnd.github+json', ...headers };
  if (process.env.GITHUB_TOKEN && new URL(url).hostname === 'api.github.com') h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const r = await fetchWithTimeout(url, { headers: h });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
async function fetchText(url, headers={}) {
  if (!isAllowedUrl(url)) throw new Error(`blocked_url:${url}`);
  const r = await fetchWithTimeout(url, { headers: { 'User-Agent': 'skills-hub-updater', ...headers } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}

function ensureShape(d) {
  d.meta = d.meta || {};
  d.categories = Array.isArray(d.categories) ? d.categories : [];
  d.skills = Array.isArray(d.skills) ? d.skills : [];
  d.tools = Array.isArray(d.tools) ? d.tools : [];
  d.prompts = Array.isArray(d.prompts) ? d.prompts : [];
  d.models = Array.isArray(d.models) ? d.models : [];
  d.news = Array.isArray(d.news) ? d.news : [];
  d.history = Array.isArray(d.history) ? d.history : [];
  d.toolFields = Array.isArray(d.toolFields) ? d.toolFields : [];
  d.promptCats = Array.isArray(d.promptCats) ? d.promptCats : [];
  d.workDomains = Array.isArray(d.workDomains) ? d.workDomains : [];
}

function nextSkillId(d) {
  return d.skills.reduce((m,s)=>Math.max(m, Number(s.n)||0), 0) + 1;
}

function guessCat(repo, desc='') {
  const t = `${repo} ${desc}`.toLowerCase();
  if (/(figma|design|ui|ux|css|tailwind)/.test(t)) return 'design';
  if (/(test|audit|a11y|accessib|lint|playwright)/.test(t)) return 'audit';
  if (/(spec|plan|task|workflow|orchestr|bmad)/.test(t)) return 'spec';
  if (/(content|copy|writing|seo)/.test(t)) return 'content';
  if (/(research|persona|journey|interview)/.test(t)) return 'cx';
  if (/(token|context|compress|cache)/.test(t)) return 'tokens';
  if (/(market|sales|gtm|business|seo)/.test(t)) return 'business';
  if (/(awesome|list|curated)/.test(t)) return 'lists';
  return 'coding';
}

function fmtDate(iso) {
  if (!iso) return '';
  return String(iso).slice(0,10);
}

async function updateGithubSkills(d, sources, added) {
  const existing = new Set(d.skills.map(s => norm(s.url)));
  const existingNames = new Set(d.skills.map(s => norm(s.name)));
  let n = nextSkillId(d);
  for (const src of (sources.githubRepos || [])) {
    try {
      const repoName = String(src.repo || '').trim();
      if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repoName)) throw new Error('invalid_repo_name');
      const repo = await fetchJson(`https://api.github.com/repos/${repoName}`);
      const url = repo.html_url;
      if (existing.has(norm(url)) || existingNames.has(norm(repo.full_name))) continue;
      const cat = src.cat || guessCat(repo.full_name, repo.description || '');
      const skill = {
        n: n++,
        name: repo.full_name,
        url,
        cat,
        kind: src.kind || 'skill',
        plat: src.plat || 'both',
        stars: fmtStars(repo.stargazers_count),
        upd: fmtDate(repo.pushed_at || repo.updated_at),
        desc: stripTags(repo.description || repo.full_name),
        en: stripTags(repo.description || repo.full_name),
        added: today,
        source: 'github'
      };
      d.skills.push(skill);
      existing.add(norm(url)); existingNames.add(norm(repo.full_name));
      added.skills.push(skill.name);
    } catch (e) {
      // keep going on source errors
      added.errors.push(`github:${src.repo}:${e.message}`);
    }
  }
}

function fmtStars(n) { return n >= 1000 ? `${(n/1000).toFixed(1)}k` : String(n || 0); }

// Refresh stars and last-update date for skills already in the list (GitHub repos only).
async function refreshGithubStats(d, added) {
  let refreshed = 0;
  for (const s of d.skills) {
    const m = String(s.url || '').match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/);
    if (!m) continue;
    try {
      const repo = await fetchJson(`https://api.github.com/repos/${m[1]}/${m[2]}`);
      const stars = fmtStars(repo.stargazers_count);
      const upd = fmtDate(repo.pushed_at || repo.updated_at);
      if (s.stars !== stars || s.upd !== upd) { s.stars = stars; s.upd = upd; refreshed++; }
    } catch (e) {
      added.errors.push(`stats:${m[1]}/${m[2]}:${e.message}`);
    }
  }
  added.refreshed = refreshed;
}

async function updateNews(d, sources, added) {
  const existing = new Set((d.news||[]).map(n => norm(n.url)));
  for (const feed of (sources.newsFeeds || [])) {
    try {
      const xml = await fetchText(feed);
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 12);
      for (const m of items) {
        const item = m[1];
        const title = stripTags((item.match(/<title>([\s\S]*?)<\/title>/) || [,''])[1]);
        const link = stripTags((item.match(/<link>([\s\S]*?)<\/link>/) || [,''])[1]);
        const pub = stripTags((item.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [,''])[1]);
        const source = stripTags((item.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [,''])[1]) || 'News';
        if (!title || !link || existing.has(norm(link))) continue;
        const date = pub ? new Date(pub).toISOString().slice(0,10) : today;
        const isAr = /[\u0600-\u06FF]/.test(title) || /hl=ar/.test(feed);
        const entry = {
          id: `news-${date}-${Buffer.from(link).toString('base64').replace(/[^a-zA-Z0-9]/g,'').slice(0,10)}`,
          date,
          cat: /figma/i.test(title) ? 'figma' : (/claude/i.test(title) ? 'claude' : (/codex/i.test(title) ? 'codex' : 'ai')),
          source,
          url: link,
          title: isAr ? title : title,
          titleAr: isAr ? title : title,
          summary: isAr ? title : title,
          summaryAr: isAr ? title : title
        };
        d.news.push(entry);
        existing.add(norm(link));
        added.news.push(entry.title.slice(0,80));
      }
    } catch (e) {
      added.errors.push(`news:${e.message}`);
    }
  }
  // newest first, dedupe, cap
  d.news = uniqBy(d.news.sort((a,b)=>String(b.date).localeCompare(String(a.date))), n => norm(n.url)).slice(0, 60);
  d.newsMeta = d.newsMeta || {};
  d.newsMeta.updated = today;
}

async function updateModels(d, sources, added) {
  const existing = new Set((d.models||[]).map(m => norm(m.link || m.repo || m.name)));
  let i = (d.models||[]).length;
  for (const src of (sources.modelSources || [])) {
    try {
      if (existing.has(norm(src.link || src.repo || src.name))) continue;
      let downloads = null;
      if (src.repo) {
        try {
          const info = await fetchJson(`https://huggingface.co/api/models/${src.repo}`);
          downloads = info.downloads || null;
        } catch (_) { /* optional */ }
      }
      const m = {
        id: `m-${Date.now().toString(36)}-${i++}`,
        name: src.name,
        maker: src.maker || '',
        params: src.params || '',
        quant: src.quant || '',
        ram: src.ram || '',
        ctx: src.ctx || '',
        lic: src.lic || '',
        bench: [],
        link: src.link,
        good: src.good || '',
        goodEn: src.goodEn || '',
        verified: today,
        quantEn: src.quantEn || src.quant || '',
        ramEn: src.ramEn || src.ram || '',
        ctxEn: src.ctxEn || src.ctx || '',
        downloads
      };
      d.models.push(m);
      existing.add(norm(m.link || m.repo || m.name));
      added.models.push(m.name);
    } catch (e) {
      added.errors.push(`model:${src.name}:${e.message}`);
    }
  }
}

function updateTools(d, sources, added) {
  const existing = new Set((d.tools||[]).map(t => norm(t.link || t.name)));
  let i = (d.tools||[]).length;
  for (const src of (sources.toolSources || [])) {
    if (existing.has(norm(src.link || src.name))) continue;
    d.tools.push({
      id: `t-${Date.now().toString(36)}-${i++}`,
      name: src.name,
      field: src.field || 'agentic',
      pricing: src.pricing || 'freemium',
      pn: src.pricing === 'paid' ? 'مدفوع' : src.pricing === 'free' ? 'مجاني' : 'مجاني بحدود',
      pnEn: src.pricing === 'paid' ? 'Paid' : src.pricing === 'free' ? 'Free' : 'Freemium',
      good: src.good || '',
      goodEn: src.goodEn || '',
      link: src.link,
      verified: today
    });
    existing.add(norm(src.link || src.name));
    added.tools.push(src.name);
  }
}

function recomputeMeta(d) {
  d.meta = d.meta || {};
  d.meta.lastUpdated = today;
  d.meta.autoUpdate = 'daily';
  d.meta.historyEnabled = true;
  d.meta.counts = {
    skills: d.skills.filter(s => (s.kind || 'skill') === 'skill').length,
    tools: d.tools.length,
    prompts: d.prompts.length,
    models: d.models.length,
    news: (d.news||[]).length,
    workflows: d.skills.filter(s=>s.kind==='workflow').length,
    agents: d.skills.filter(s=>s.kind==='agent').length,
  };
}

function appendHistory(d, added) {
  d.history = Array.isArray(d.history) ? d.history : [];
  const totalAdded = added.skills.length + added.tools.length + added.news.length + added.models.length;
  const summary = totalAdded
    ? `Auto update: +${added.skills.length} skills, +${added.tools.length} tools, +${added.news.length} news, +${added.models.length} models; ${added.refreshed || 0} skill stats refreshed.`
    : `Daily check: no new items; ${added.refreshed || 0} skill stats refreshed.`;
  const summaryAr = totalAdded
    ? `تحديث تلقائي: +${added.skills.length} سكيل، +${added.tools.length} أداة، +${added.news.length} خبر، +${added.models.length} موديل، واتحدثت أرقام ${added.refreshed || 0} سكيل.`
    : `فحص يومي: مفيش عناصر جديدة، واتحدثت أرقام ${added.refreshed || 0} سكيل.`;
  const entry = { date: today, type: totalAdded ? 'auto-add' : 'daily-check', summary, summaryAr, counts: d.meta.counts, added };
  const idx = d.history.findIndex(h => h.date === today && (h.type === 'auto-add' || h.type === 'daily-check'));
  if (idx >= 0) d.history[idx] = entry; else d.history.unshift(entry);
  d.history = d.history.slice(0, 365);
}

async function main() {
  const d = readJson(DATA_PATH);
  const sources = readJson(SOURCES_PATH);
  ensureShape(d);
  const added = { skills: [], tools: [], models: [], news: [], errors: [] };

  await updateGithubSkills(d, sources, added);
  await refreshGithubStats(d, added);
  await updateNews(d, sources, added);
  await updateModels(d, sources, added);
  updateTools(d, sources, added);

  // dedupe
  d.skills = uniqBy(d.skills, s => norm(s.url || s.name));
  d.tools = uniqBy(d.tools, t => norm(t.link || t.name));
  d.models = uniqBy(d.models, m => norm(m.link || m.name));
  d.news = uniqBy(d.news, n => norm(n.url || n.title));

  recomputeMeta(d);
  appendHistory(d, added);
  writeJson(DATA_PATH, d);
  fs.mkdirSync('public', { recursive: true });
  writeJson('public/data.json', d);
  console.log(JSON.stringify({ date: today, counts: d.meta.counts, refreshed: added.refreshed || 0, added: { skills: added.skills.length, tools: added.tools.length, models: added.models.length, news: added.news.length, errors: added.errors.length } }));
  if (added.errors.length) console.log('errors:', added.errors.slice(0,5).join(' | '));
}

main().catch(e => { console.error(e); process.exit(1); });
