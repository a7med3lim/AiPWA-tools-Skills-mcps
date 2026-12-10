import React, { useEffect, useMemo, useState } from 'react';
import {
  IonApp, IonAvatar, IonBadge, IonButton, IonButtons, IonCard, IonCardContent, IonChip, IonContent, IonHeader,
  IonIcon, IonInput, IonItem, IonLabel, IonList, IonListHeader, IonModal, IonNote, IonPage, IonRouterOutlet,
  IonSearchbar, IonSegment, IonSegmentButton, IonTabBar, IonTabButton, IonTabs, IonTitle, IonToolbar
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { createHashHistory } from 'history';
const appHistory = createHashHistory();
import { Redirect, Route, useHistory } from 'react-router-dom';
import {
  homeOutline, notificationsOutline, personCircleOutline, settingsOutline, openOutline, globeOutline,
  mailOutline, callOutline, logoLinkedin, logoGithub, briefcaseOutline, locationOutline, documentTextOutline, sparklesOutline,
  heartOutline, heart, bookmarkOutline, bookmark, optionsOutline, closeOutline, chevronForwardOutline, addOutline,
  starOutline, flashOutline, codeSlashOutline, colorPaletteOutline, hardwareChipOutline, rocketOutline, schoolOutline,
  checkmarkCircle, ellipseOutline, trashOutline, funnelOutline, copyOutline, shareOutline,
  checkmarkDoneOutline, shieldCheckmarkOutline, barChartOutline, searchOutline, clipboardOutline, megaphoneOutline,
  trendingUpOutline, headsetOutline, imageOutline, createOutline, cubeOutline, peopleOutline, cashOutline, libraryOutline,
  medkitOutline, gridOutline, listOutline, appsOutline, chevronDownOutline
} from 'ionicons/icons';
import type { DataFile, Lang, Skill, Tool, Prompt, Model } from './data';
import { UI, countLabel, fmtDate, inDomainModel, inDomainPrompt, inDomainSkill, inDomainTool, pick, safeHttpUrl } from './data';

type ResType = 'skills' | 'workflows' | 'agents' | 'tools' | 'local' | 'prompts';
type DetailItem =
  | { kind: 'skill'; item: Skill }
  | { kind: 'tool'; item: Tool }
  | { kind: 'prompt'; item: Prompt }
  | { kind: 'model'; item: Model };

interface FavList { id: string; name: string; color: string; icon: string; items: string[]; }
interface Interests { domains: string[]; types: ResType[]; }

const LANG_KEY = 'ash.lang';
const THEME_KEY = 'ash.theme';
const SEEN_NEWS_KEY = 'ash.seenNewsDate';
const LISTS_KEY = 'ash.lists.v1';
const INTERESTS_KEY = 'ash.interests';
const DOMAIN_KEY = 'ash.domain';
const TYPE_KEY = 'ash.type';

const DOMAIN_META: Record<string, { icon: string; color: string }> = {
  design: { icon: colorPaletteOutline, color: '#AF52DE' }, dev: { icon: codeSlashOutline, color: '#007AFF' },
  local: { icon: hardwareChipOutline, color: '#5856D6' }, quality: { icon: checkmarkDoneOutline, color: '#34C759' },
  security: { icon: shieldCheckmarkOutline, color: '#5B6B82' }, data: { icon: barChartOutline, color: '#0A84FF' },
  research: { icon: searchOutline, color: '#30B0C7' }, product: { icon: clipboardOutline, color: '#FF9500' },
  marketing: { icon: megaphoneOutline, color: '#FF2D55' }, sales: { icon: trendingUpOutline, color: '#28A745' },
  support: { icon: headsetOutline, color: '#00C7BE' }, media: { icon: imageOutline, color: '#FF6B35' },
  writing: { icon: createOutline, color: '#A2845E' }, '3d': { icon: cubeOutline, color: '#6E56CF' },
  operations: { icon: flashOutline, color: '#FFB800' }, office: { icon: briefcaseOutline, color: '#8E8E93' },
  hr: { icon: peopleOutline, color: '#E85D9E' }, finance: { icon: cashOutline, color: '#2E9E5B' },
  legal: { icon: libraryOutline, color: '#7D5A3C' }, education: { icon: schoolOutline, color: '#1E88E5' },
  health: { icon: medkitOutline, color: '#E53935' },
};
function domainMeta(id?: string) { return (id && DOMAIN_META[id]) || { icon: appsOutline, color: '#8E8E93' }; }
function domainsForItem(d: DetailItem, domains: DataFile['workDomains']) {
  return (domains || []).filter(w =>
    d.kind === 'skill' ? inDomainSkill(d.item, w.id, domains) :
    d.kind === 'tool' ? inDomainTool(d.item, w.id, domains) :
    d.kind === 'prompt' ? inDomainPrompt(d.item, w.id, domains) : inDomainModel(d.item, w.id));
}
function isRecent(added: string | undefined, ref: string | undefined, days = 14) {
  if (!added || !ref) return false;
  const diff = (Date.parse(ref) - Date.parse(added)) / 86400000;
  return diff >= 0 && diff <= days;
}

const LIST_COLORS = ['#007AFF','#34C759','#FF9500','#FF3B30','#AF52DE','#5856D6','#FF2D55','#00C7BE'];
const LIST_ICONS: { id: string; icon: string }[] = [
  { id: 'bookmark', icon: bookmark }, { id: 'star', icon: starOutline }, { id: 'heart', icon: heart },
  { id: 'flash', icon: flashOutline }, { id: 'code', icon: codeSlashOutline }, { id: 'design', icon: colorPaletteOutline },
  { id: 'chip', icon: hardwareChipOutline }, { id: 'rocket', icon: rocketOutline }, { id: 'school', icon: schoolOutline },
];

function loadJSON<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) as T : fallback; } catch { return fallback; }
}
function uid() { return Math.random().toString(36).slice(2, 9); }

function useLang() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar'));
  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  return { lang, setLang };
}
type ThemeMode = 'system' | 'light' | 'dark';
function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const v = localStorage.getItem(THEME_KEY); return v === 'dark' || v === 'light' ? v : 'system';
  });
  useEffect(() => {
    localStorage.setItem(THEME_KEY, mode);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'system' && mq.matches);
      document.documentElement.classList.toggle('ion-palette-dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#000000' : '#f2f2f7');
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [mode]);
  return { mode, setMode };
}

function itemKey(d: DetailItem): string {
  switch (d.kind) {
    case 'skill': return `skill:${d.item.kind || 'skill'}:${d.item.n}:${d.item.url}`;
    case 'tool': return `tool:${d.item.id || d.item.link}`;
    case 'prompt': return `prompt:${d.item.id}`;
    case 'model': return `model:${d.item.id || d.item.link}`;
  }
}
function typeOf(d: DetailItem): ResType {
  if (d.kind === 'skill') return (d.item.kind as ResType) || 'skills';
  if (d.kind === 'tool') return 'tools';
  if (d.kind === 'model') return 'local';
  return 'prompts';
}
function typeLabel(t: ResType, ui: { [K in keyof typeof UI['ar']]: string }) {
  const map: Record<ResType,string> = { skills: ui.skills, workflows: ui.workflows, agents: ui.agents, tools: ui.tools, local: ui.local, prompts: ui.prompts };
  return map[t];
}
function iconForId(id: string) { return LIST_ICONS.find(i=>i.id===id)?.icon || bookmark; }

function useLists() {
  const [lists, setLists] = useState<FavList[]>(() => {
    const merged: Record<string,string> = {
      'tool:t-mxhgy6nh-63': 'tool:bolt',
      'tool:t-mxhgy6nh-64': 'tool:lovable',
      'tool:t-mxhgy6nh-66': 'tool:n8n',
    };
    return loadJSON<FavList[]>(LISTS_KEY, []).map(list => ({
      ...list, items: [...new Set(list.items.map(key => merged[key] ?? key))],
    }));
  });
  useEffect(() => { localStorage.setItem(LISTS_KEY, JSON.stringify(lists)); }, [lists]);
  const ensureDefault = (lang: Lang) => {
    setLists(prev => prev.length ? prev : [{ id: 'default', name: lang === 'ar' ? 'المفضلة' : 'Favorites', color: '#007AFF', icon: 'bookmark', items: [] }]);
  };
  const createList = (name: string, color: string, icon: string, items: string[] = []) => setLists(prev => [...prev, { id: uid(), name: name.trim() || 'List', color, icon, items }]);
  const deleteList = (id: string) => setLists(prev => prev.filter(l => l.id !== id));
  const toggleInList = (listId: string, key: string) => setLists(prev => prev.map(l => l.id !== listId ? l : ({ ...l, items: l.items.includes(key) ? l.items.filter(x=>x!==key) : [...l.items, key] })));
  const isSaved = (key: string) => lists.some(l => l.items.includes(key));
  const listsFor = (key: string) => lists.filter(l => l.items.includes(key));
  const countFor = (key: string) => lists.filter(l => l.items.includes(key)).length;
  return { lists, setLists, ensureDefault, createList, deleteList, toggleInList, isSaved, listsFor, countFor };
}
function useInterests() {
  const [interests, setInterests] = useState<Interests>(() => loadJSON<Interests>(INTERESTS_KEY, { domains: [], types: [] }));
  useEffect(() => { localStorage.setItem(INTERESTS_KEY, JSON.stringify(interests)); }, [interests]);
  const toggleDomain = (id: string) => setInterests(p => ({ ...p, domains: p.domains.includes(id) ? p.domains.filter(x=>x!==id) : [...p.domains, id] }));
  const toggleType = (t: ResType) => setInterests(p => ({ ...p, types: p.types.includes(t) ? p.types.filter(x=>x!==t) : [...p.types, t] }));
  const clear = () => setInterests({ domains: [], types: [] });
  return { interests, setInterests, toggleDomain, toggleType, clear };
}

function thumbFor(d: DetailItem) {
  const name = (d.kind === 'skill' ? d.item.name : d.kind === 'tool' ? d.item.name : d.kind === 'model' ? d.item.name : (d.item.title || 'P')).trim();
  const letter = (name[0] || '?').toUpperCase();
  const palette = ['#007AFF','#34C759','#FF9500','#AF52DE','#FF2D55','#5856D6','#0A84FF','#30B0C7'];
  let hash = 0; for (let i=0;i<name.length;i++) hash = (hash*31 + name.charCodeAt(i))|0;
  const bg = palette[Math.abs(hash) % palette.length];
  return { letter, bg };
}

function LangSheet({ open, lang, onClose, onSelect }: { open:boolean; lang:Lang; onClose:()=>void; onSelect:(l:Lang)=>void; }) {
  const t = UI[lang];
  return (
    <IonModal isOpen={open} onDidDismiss={onClose} initialBreakpoint={0.35} breakpoints={[0,0.35,0.5]} className="sheet-modal">
      <IonHeader><IonToolbar>
        <IonTitle>{t.chooseLang}</IonTitle>
        <IonButtons slot="end"><IonButton onClick={onClose}><IonIcon icon={closeOutline} /></IonButton></IonButtons>
      </IonToolbar></IonHeader>
      <IonContent>
        <div className="sheet-body">
          <IonList inset className="native-list">
            <IonItem button detail={false} onClick={()=>{onSelect('ar'); onClose();}}>
              <IonLabel>العربية</IonLabel>
              {lang==='ar' && <IonIcon icon={checkmarkCircle} color="primary" slot="end" />}
            </IonItem>
            <IonItem button detail={false} lines="none" onClick={()=>{onSelect('en'); onClose();}}>
              <IonLabel>English</IonLabel>
              {lang==='en' && <IonIcon icon={checkmarkCircle} color="primary" slot="end" />}
            </IonItem>
          </IonList>
        </div>
      </IonContent>
    </IonModal>
  );
}

function SaveToListSheet({ open, onClose, lang, lists, itemKeyStr, onToggle, onCreate }: {
  open:boolean; onClose:()=>void; lang:Lang; lists:FavList[]; itemKeyStr:string;
  onToggle:(listId:string, key:string)=>void; onCreate:(name:string,color:string,icon:string)=>void;
}) {
  const t = UI[lang];
  const [name, setName] = useState(''); const [color, setColor] = useState(LIST_COLORS[0]); const [icon, setIcon] = useState(LIST_ICONS[0].id);
  return (
    <IonModal isOpen={open} onDidDismiss={onClose} initialBreakpoint={0.75} breakpoints={[0,0.5,0.75,0.95]} className="sheet-modal">
      <IonHeader><IonToolbar>
        <IonTitle>{t.addToList}</IonTitle>
        <IonButtons slot="end"><IonButton onClick={onClose}>{t.done}</IonButton></IonButtons>
      </IonToolbar></IonHeader>
      <IonContent>
        <div className="sheet-body">
          <IonList inset className="native-list">
            {lists.map(l => { const on = l.items.includes(itemKeyStr); return (
              <IonItem key={l.id} button detail={false} onClick={()=>onToggle(l.id, itemKeyStr)}>
                <div className="list-icon" slot="start" style={{background:l.color}}><IonIcon icon={iconForId(l.icon)} /></div>
                <IonLabel>{l.name}</IonLabel>
                <IonNote slot="end">{l.items.length}</IonNote>
                <IonIcon slot="end" icon={on ? checkmarkCircle : ellipseOutline} color={on ? 'primary' : 'medium'} />
              </IonItem>
            ); })}
            {!lists.length && <IonItem><IonLabel className="muted">{t.noResults}</IonLabel></IonItem>}
          </IonList>

          <div className="section-title" style={{marginTop:16}}>{t.newList}</div>
          <IonList inset className="native-list">
            <IonItem><label className="list-name-field">{t.listName}<input placeholder={lang==='ar'?'مثال: أدوات التصميم':'e.g. Design tools'} value={name} onChange={e=>setName(e.target.value)} /></label></IonItem>
          </IonList>
          <div className="swatches">
            {LIST_COLORS.map(c => <button key={c} className={`swatch ${color===c?'on':''}`} style={{background:c}} onClick={()=>setColor(c)} aria-label={c} />)}
          </div>
          <div className="icon-picks">
            {LIST_ICONS.map(ic => <button key={ic.id} className={`icon-pick ${icon===ic.id?'on':''}`} onClick={()=>setIcon(ic.id)}><IonIcon icon={ic.icon} /></button>)}
          </div>
          <IonButton expand="block" style={{marginTop:14}} onClick={()=>{ if(!name.trim()) return; onCreate(name,color,icon); setName(''); }}>{t.create}</IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
}

function ResourceRow({ d, lang, data, saved, onSave, onOpen, hideSave }: {
  d: DetailItem; lang: Lang; data: DataFile; saved: boolean; onSave: () => void; onOpen: () => void; hideSave?: boolean;
}) {
  const t = UI[lang];
  let title = ''; let subtitle = ''; let desc = ''; let chip = ''; let metaBadge = ''; let isNew = false;
  if (d.kind === 'skill') { const s=d.item; const c=data.categories?.find(x=>x.id===s.cat); title=s.name; desc=pick(s.desc,s.en,lang); chip = s.kind==='workflow'?t.workflows:s.kind==='agent'?t.agents:t.skills; subtitle = `${pick(c?.ar,c?.en,lang)||s.cat}${s.plat?` · ${s.plat}`:''}`; metaBadge = s.stars ? `★ ${s.stars}` : ''; isNew = isRecent(s.added, data.meta?.lastUpdated); }
  else if (d.kind === 'tool') { const it=d.item; isNew = isRecent(it.added, data.meta?.lastUpdated); const field=data.toolFields?.find(f=>f.id===it.field); title=it.name; subtitle=`${pick(field?.ar,field?.en,lang)||it.field}`; desc=pick(it.good,it.goodEn,lang); chip=t.tools; metaBadge = ({free:t.free, paid:t.paid, freemium:t.freemium, trial:t.trial, unknown:lang==='ar'?'السعر مش مؤكد':'Price unconfirmed'} as Record<string,string>)[it.pricing] || it.pricing; }
  else if (d.kind === 'prompt') { const p=d.item; title=pick(p.title,p.titleEn,lang); subtitle=`${pick(p.catAr,p.catEn,lang)||p.cat}`; desc=pick(p.text,p.textEn,lang); chip=t.prompts; }
  else { const m=d.item; title=m.name; subtitle=`${m.maker||'LLM'}${m.params?` · ${m.params}`:''}`; desc=pick(m.good,m.goodEn,lang); chip=t.local; metaBadge = m.ram ? (pick(m.ram,m.ramEn,lang)||'') : ''; }
  const th = thumbFor(d);
  return (
    <div className="res-row" onClick={onOpen} role="button" tabIndex={0} aria-label={title}
      onKeyDown={(e)=>{ if (e.target !== e.currentTarget) return; if(e.key==='Enter'||e.key===' ') { e.preventDefault(); onOpen(); } }}>
      <div className="res-thumb" style={{background: th.bg}} aria-hidden="true">
        <span className="res-thumb-letter">{th.letter}</span>
      </div>
      <div className="res-body">
        <div className="res-top">
          <span className="res-chip">{chip}{isNew && <span className="new-badge">{t.newBadge}</span>}</span>
          {metaBadge && <span className="res-meta">{metaBadge}</span>}
        </div>
        <div className="res-title">{title}</div>
        <div className="res-sub">{subtitle}</div>
        <div className="res-desc">{desc}</div>
      </div>
      <div className="res-actions" onClick={(e)=>e.stopPropagation()}>
        {!hideSave && <button className={`icon-btn ${saved?'saved':''}`} onClick={onSave} aria-label={`${t.save}: ${title}`} aria-pressed={saved}>
          <IonIcon icon={saved ? bookmark : bookmarkOutline} />
        </button>}
        <IonIcon icon={chevronForwardOutline} className="res-chevron" aria-hidden="true" />
      </div>
    </div>
  );
}

function DetailSheet({ detail, lang, data, saved, onSave, onClose, onOpen, onPickDomain }: {
  detail: DetailItem | null; lang: Lang; data: DataFile; saved: boolean; onSave: () => void; onClose: () => void;
  onOpen?: (d: DetailItem) => void; onPickDomain?: (id: string) => void;
}) {
  const t = UI[lang];
  const [copied, setCopied] = useState(false);
  const open = !!detail;
  let title=''; let subtitle=''; let desc=''; let url: string|undefined; let rows: {k:string;v:string}[] = []; let kindLabel='';
  if (detail?.kind === 'skill') {
    const s = detail.item; const c = data.categories?.find(x=>x.id===s.cat); title=s.name; subtitle=pick(c?.ar,c?.en,lang)||s.cat; desc=pick(s.desc,s.en,lang); url=s.url;
    kindLabel = s.kind === 'workflow' ? t.workflows : s.kind === 'agent' ? t.agents : t.skills;
    rows = [{k:t.view, v:kindLabel},{k:t.platform, v:s.plat||'-'},{k:t.stars, v:s.stars||'-'},{k:t.date, v:fmtDate(s.upd,lang)||'-'}];
  } else if (detail?.kind === 'tool') {
    const it = detail.item; const field=data.toolFields?.find(f=>f.id===it.field);
    title=it.name; subtitle=pick(field?.ar,field?.en,lang)||it.field; desc=pick(it.good,it.goodEn,lang); url=it.link; kindLabel=t.tools;
    rows=[{k:t.view,v:kindLabel},{k:t.field,v:subtitle},{k:(lang==='ar'?'السعر':'Pricing'),v:pick(it.pn,it.pnEn,lang)||it.pricing},{k:t.verified,v:fmtDate(it.verified,lang)||'-'}];
  } else if (detail?.kind === 'prompt') {
    const p = detail.item; title=pick(p.title,p.titleEn,lang); subtitle=pick(p.catAr,p.catEn,lang)||p.cat; desc=pick(p.text,p.textEn,lang); kindLabel=t.prompts;
    rows=[{k:t.view,v:kindLabel},{k:t.cat,v:subtitle}];
  } else if (detail?.kind === 'model') {
    const m = detail.item; title=m.name; subtitle=m.maker||'Local LLM'; desc=pick(m.good,m.goodEn,lang); url=m.link; kindLabel=t.local;
    rows=[{k:t.view,v:kindLabel},{k:t.modelSize,v:m.params||'-'},{k:t.ram,v:pick(m.ram,m.ramEn,lang)||'-'},{k:t.ctx,v:pick(m.ctx,m.ctxEn,lang)||'-'}];
  }
  const th = detail ? thumbFor(detail) : {letter:'?', bg:'#888'};
  const itemDomains = useMemo(() => detail ? domainsForItem(detail, data.workDomains || []) : [], [detail, data.workDomains]);
  const related = useMemo<DetailItem[]>(() => {
    if (!detail || !itemDomains.length) return [];
    const dom = itemDomains[0].id; const ws = data.workDomains || []; const self = itemKey(detail);
    const pool: DetailItem[] = detail.kind === 'tool' ? data.tools.filter(x => inDomainTool(x, dom, ws)).map(item => ({kind:'tool' as const, item}))
      : detail.kind === 'prompt' ? data.prompts.filter(x => inDomainPrompt(x, dom, ws)).map(item => ({kind:'prompt' as const, item}))
      : detail.kind === 'model' ? data.models.map(item => ({kind:'model' as const, item}))
      : data.skills.filter(x => inDomainSkill(x, dom, ws)).map(item => ({kind:'skill' as const, item}));
    return pool.filter(x => itemKey(x) !== self).slice(0, 4);
  }, [detail, itemDomains, data]);
  const share = async () => {
    const text = `${title}${url ? `\n${url}` : ''}`;
    try { if (navigator.share) await navigator.share({ title, text, url: safeHttpUrl(url) || undefined }); else { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(()=>setCopied(false),1200); } } catch {}
  };
  const copyText = async () => { if (!desc) return; try { await navigator.clipboard.writeText(desc); setCopied(true); setTimeout(()=>setCopied(false),1200);} catch {} };
  const safe = safeHttpUrl(url);

  return (
    <IonModal isOpen={open} onDidDismiss={onClose} initialBreakpoint={0.78} breakpoints={[0,0.5,0.78,0.95]} className="sheet-modal">
      <IonHeader><IonToolbar>
        <IonTitle>{t.details}</IonTitle>
        <IonButtons slot="end"><IonButton onClick={onClose}><IonIcon icon={closeOutline} /></IonButton></IonButtons>
      </IonToolbar></IonHeader>
      <IonContent>
        <div className="sheet-body">
          <div className="sheet-hero">
            <div className="res-thumb lg" style={{background: th.bg}}><span className="res-thumb-letter">{th.letter}</span></div>
            <div style={{minWidth:0}}>
              {kindLabel && <span className="res-chip">{kindLabel}</span>}
              <h2 className="sheet-title">{title}</h2>
              {subtitle && <div className="muted">{subtitle}</div>}
            </div>
          </div>
          {!!itemDomains.length && (
            <div className="detail-domains">
              {itemDomains.map(w => (
                <button key={w.id} className="mini-pill" onClick={onPickDomain ? ()=>{ onClose(); onPickDomain(w.id); } : undefined} disabled={!onPickDomain}>
                  <DomainIcon id={w.id} size="sm" />{pick(w.ar,w.en,lang)}
                </button>
              ))}
            </div>
          )}
          {desc && (detail?.kind === 'prompt' ? <pre className="prompt-box" dir="auto">{desc}</pre> : <p className="sheet-desc">{desc}</p>)}
          {!!rows.length && (
            <IonList className="native-list" inset={true}>
              {rows.filter(r=>r.v && r.v!=='-').map(r => (
                <IonItem key={r.k} lines="inset"><IonLabel className="muted">{r.k}</IonLabel><IonNote slot="end" className="row-val">{r.v}</IonNote></IonItem>
              ))}
            </IonList>
          )}
          <div className="sheet-actions">
            {safe && <IonButton expand="block" href={safe} target="_blank" rel="noopener noreferrer"><IonIcon slot="start" icon={openOutline} />{t.open}</IonButton>}
            <div className="sheet-actions-row">
              <IonButton fill="outline" expand="block" onClick={onSave}><IonIcon slot="start" icon={saved?bookmark:bookmarkOutline} />{saved ? (lang==='ar'?'محفوظ':'Saved') : t.save}</IonButton>
              {desc && <IonButton fill="outline" expand="block" onClick={copyText}><IonIcon slot="start" icon={copyOutline} />{copied ? t.copied : (detail?.kind==='prompt' ? t.copyPrompt : t.copy)}</IonButton>}
              {safe && <IonButton className="share-btn" fill="outline" onClick={share} aria-label={t.share}><IonIcon slot="icon-only" icon={shareOutline} /></IonButton>}
            </div>
          </div>
          {onOpen && !!related.length && (
            <>
              <div className="section-head"><span className="section-title">{t.related}</span></div>
              <div className="res-list">
                {related.map(r => <ResourceRow key={itemKey(r)} d={r} lang={lang} data={data} saved={false} onSave={()=>{}} onOpen={()=>onOpen(r)} hideSave />)}
              </div>
            </>
          )}
        </div>
      </IonContent>
    </IonModal>
  );
}

const TYPE_ORDER: ResType[] = ['tools','skills','workflows','agents','prompts','local'];
const PAGE_SIZE = 30;

function DomainIcon({ id, size = 'md' }: { id?: string; size?: 'sm'|'md'|'lg' }) {
  const meta = domainMeta(id);
  return <span className={`dom-icon ${size}`} style={{ background: meta.color }} aria-hidden="true"><IonIcon icon={meta.icon} /></span>;
}

function DomainSheet({ open, onClose, lang, domains, counts, total, value, onSelect }: {
  open: boolean; onClose: () => void; lang: Lang; domains: DataFile['workDomains']; counts: Record<string, number>;
  total: number; value: string; onSelect: (id: string) => void;
}) {
  const t = UI[lang];
  const [q, setQ] = useState('');
  const qq = q.trim().toLowerCase();
  const list = domains.filter(d => !qq || `${d.ar} ${d.en}`.toLowerCase().includes(qq));
  const choose = (id: string) => { onSelect(id); onClose(); };
  const row = (id: string, name: string, count: number, icon: React.ReactNode) => (
    <button key={id} className={`domain-row ${value===id?'on':''}`} onClick={()=>choose(id)} aria-pressed={value===id}>
      {icon}
      <span className="domain-row-text"><strong>{name}</strong><small>{countLabel(count, 'item', lang)}</small></span>
      {value===id && <IonIcon icon={checkmarkCircle} className="domain-row-check" aria-hidden="true" />}
    </button>
  );
  return (
    <IonModal isOpen={open} onDidDismiss={()=>{ setQ(''); onClose(); }} initialBreakpoint={0.75} breakpoints={[0,0.75,1]} className="sheet-modal">
      <IonHeader><IonToolbar>
        <IonTitle>{t.pickDomain}</IonTitle>
        <IonButtons slot="end"><IonButton onClick={onClose} aria-label={t.cancel}><IonIcon icon={closeOutline} /></IonButton></IonButtons>
      </IonToolbar>
      <IonToolbar><IonSearchbar value={q} onIonInput={e=>setQ(e.detail.value||'')} placeholder={t.searchDomains} /></IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="sheet-body">
          <div className="domain-rows">
            {!qq && row('all', t.showAllDomains, total, <span className="dom-icon" style={{background:'var(--app-accent)'}} aria-hidden="true"><IonIcon icon={appsOutline} /></span>)}
            {list.map(d => row(d.id, pick(d.ar,d.en,lang), counts[d.id] || 0, <DomainIcon id={d.id} />))}
          </div>
          {!list.length && <div className="empty-inline">{t.noResults}</div>}
        </div>
      </IonContent>
    </IonModal>
  );
}

function HomePage({ data, lang, onOpenLang, onOpenNotifs, unread, interests, isSaved, openSave }: {
  data: DataFile; lang: Lang; onOpenLang:()=>void; onOpenNotifs:()=>void; unread:number;
  interests: Interests; isSaved:(k:string)=>boolean; openSave:(d:DetailItem)=>void;
}) {
  const t = UI[lang];
  const history = useHistory();
  const domains = data.workDomains || [];
  const [domain, setDomainRaw] = useState(() => {
    const v = localStorage.getItem(DOMAIN_KEY) || 'all';
    return v === 'all' || domains.some(d => d.id === v) ? v : 'all';
  });
  const [type, setTypeRaw] = useState<ResType|'all'>(() => (localStorage.getItem(TYPE_KEY) as ResType|'all') || 'all');
  const [grid, setGrid] = useState(() => localStorage.getItem('ash.layout') === 'grid');
  const [q, setQ] = useState('');
  const [detail, setDetail] = useState<DetailItem|null>(null);
  const [myMode, setMyMode] = useState(false);
  const [pricing, setPricing] = useState<'all'|'free'|'freemium'|'paid'|'trial'>('all');
  const [sortBy, setSortBy] = useState<'latest'|'name'>('latest');
  const [showFilters, setShowFilters] = useState(false);
  const [showDomains, setShowDomains] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);
  const [assistDomain, setAssistDomain] = useState('all');
  const [assistBudget, setAssistBudget] = useState<'all'|'free'|'freemium'|'paid'>('all');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const setDomain = (v: string) => { setDomainRaw(v); localStorage.setItem(DOMAIN_KEY, v); setLimit(PAGE_SIZE); };
  const setType = (v: ResType|'all') => { setTypeRaw(v); localStorage.setItem(TYPE_KEY, v); setLimit(PAGE_SIZE); };
  const pickDomain = (v: string) => { setDomain(v); setDetail(null); document.querySelector('ion-content')?.scrollToTop?.(300); };

  const latestStory = useMemo(() => [...data.news].sort((a,b)=>b.date.localeCompare(a.date))[0], [data.news]);
  const hasInterests = interests.domains.length > 0 || interests.types.length > 0;
  const pricingOptions = [
    {v:'all', ar:'كل الأسعار', en:'All'},
    {v:'free', ar:'مجاني', en:'Free'},
    {v:'freemium', ar:'مجاني بحدود', en:'Freemium'},
    {v:'paid', ar:'مدفوع', en:'Paid'},
    {v:'trial', ar:'تجربة مجانية', en:'Free trial'},
  ] as const;

  const domainCounts = useMemo(() => {
    const out: Record<string, number> = {};
    for (const d of domains) {
      out[d.id] = data.tools.filter(x => inDomainTool(x, d.id, domains)).length
        + data.skills.filter(x => inDomainSkill(x, d.id, domains)).length
        + data.prompts.filter(x => inDomainPrompt(x, d.id, domains)).length
        + data.models.filter(x => inDomainModel(x, d.id)).length;
    }
    return out;
  }, [data, domains]);

  const assistResults = useMemo(() => data.tools.filter(it =>
      (assistDomain === 'all' || inDomainTool(it, assistDomain, domains)) && (assistBudget === 'all' || it.pricing === assistBudget))
    .slice(0, 8).map(item => ({kind:'tool' as const, item})), [data.tools, assistDomain, assistBudget, domains]);

  const matchesDomain = (fn: (id:string)=>boolean) => {
    if (myMode) return interests.domains.length ? interests.domains.some(fn) : true;
    return domain === 'all' || fn(domain);
  };
  const qq = q.trim().toLowerCase();

  // Every type filtered by domain + search (+ pricing for tools), independent of the selected type.
  const byType = useMemo(() => {
    const skillsOf = (k: string) => data.skills
      .filter(s => (s.kind || 'skill') === k)
      .filter(s => matchesDomain(id => inDomainSkill(s, id, domains)))
      .filter(s => !qq || `${s.name} ${s.desc||''} ${s.en||''} ${s.cat} ${s.plat||''}`.toLowerCase().includes(qq))
      .sort((a,b) => sortBy === 'name' ? a.name.localeCompare(b.name) : Number(!!b.top) - Number(!!a.top) || (b.upd||'').localeCompare(a.upd||''))
      .map(item => ({ kind: 'skill' as const, item }));
    const tools = data.tools
      .filter(it => matchesDomain(id => inDomainTool(it, id, domains)))
      .filter(it => pricing === 'all' || it.pricing === pricing)
      .filter(it => !qq || `${it.name} ${it.good||''} ${it.goodEn||''} ${it.field} ${it.pricing}`.toLowerCase().includes(qq))
      .sort((a,b) => sortBy === 'name' ? a.name.localeCompare(b.name) : (b.added||b.verified||'').localeCompare(a.added||a.verified||'') || a.name.localeCompare(b.name))
      .map(item => ({ kind: 'tool' as const, item }));
    const prompts = data.prompts
      .filter(p => matchesDomain(id => inDomainPrompt(p, id, domains)))
      .filter(p => !qq || `${p.title} ${p.titleEn||''} ${p.text||''} ${p.textEn||''}`.toLowerCase().includes(qq))
      .sort((a,b) => sortBy === 'name' ? pick(a.title,a.titleEn,lang).localeCompare(pick(b.title,b.titleEn,lang)) : 0)
      .map(item => ({ kind: 'prompt' as const, item }));
    const local = data.models
      .filter(m => matchesDomain(id => inDomainModel(m, id)))
      .filter(m => !qq || `${m.name} ${m.maker||''} ${m.good||''} ${m.goodEn||''}`.toLowerCase().includes(qq))
      .sort((a,b) => sortBy === 'name' ? a.name.localeCompare(b.name) : 0)
      .map(item => ({ kind: 'model' as const, item }));
    const all: Record<ResType, DetailItem[]> = { tools, skills: skillsOf('skill'), workflows: skillsOf('workflow'), agents: skillsOf('agent'), prompts, local };
    if (myMode && interests.types.length) for (const k of TYPE_ORDER) if (!interests.types.includes(k)) all[k] = [];
    return all;
  }, [data, domains, domain, qq, pricing, sortBy, myMode, interests, lang]); // eslint-disable-line

  const total = TYPE_ORDER.reduce((n, k) => n + byType[k].length, 0);
  const activeType: ResType|'all' = myMode ? 'all' : type;
  const visible = activeType === 'all' ? [] : byType[activeType];
  const filtersOn = pricing !== 'all' || sortBy !== 'latest';
  const anyFilter = domain !== 'all' || filtersOn || !!q;
  const resetAll = () => { setDomain('all'); setQ(''); setPricing('all'); setSortBy('latest'); setType('all'); };
  const browsing = !myMode && domain === 'all' && !qq;
  const currentDomain = domains.find(d => d.id === domain);
  const toggleLayout = (next: boolean) => { setGrid(next); localStorage.setItem('ash.layout', next ? 'grid' : 'list'); };

  const renderRows = (items: DetailItem[]) => (
    <div className={grid ? 'res-grid' : 'res-list'}>
      {items.map(d => { const k = itemKey(d); return (
        <ResourceRow key={k} d={d} lang={lang} data={data} saved={isSaved(k)} onSave={()=>openSave(d)} onOpen={()=>setDetail(d)} />
      ); })}
    </div>
  );

  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{t.discover}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onOpenLang} aria-label={t.language}><IonIcon slot="icon-only" icon={globeOutline} /></IonButton>
            <IonButton onClick={onOpenNotifs} aria-label={t.news} className="notif-btn">
              <IonIcon slot="icon-only" icon={notificationsOutline} />
              {unread > 0 && <span className="dot-badge" />}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{t.discover}</IonTitle>
          </IonToolbar>
          <IonToolbar>
            <IonSearchbar value={q} debounce={150} onIonInput={e=>{ setQ(e.detail.value||''); setLimit(PAGE_SIZE); }}
              placeholder={currentDomain ? `${t.searchIn} ${pick(currentDomain.ar,currentDomain.en,lang)}` : t.search} />
          </IonToolbar>
        </IonHeader>

        <div className="page-pad">
          <div className="seg-wrap">
            <IonSegment value={myMode ? 'mine' : 'all'} onIonChange={e=>setMyMode(e.detail.value==='mine')}>
              <IonSegmentButton value="all"><IonLabel>{t.explore}</IonLabel></IonSegmentButton>
              <IonSegmentButton value="mine"><IonLabel>{t.forYou}</IonLabel></IonSegmentButton>
            </IonSegment>
          </div>

          {browsing && (
            <section className="hero-apple highlights">
              <div className="hero-apple-top">
                <div>
                  <h2>{lang==='ar'?'كل أدوات AI لشغلك':'AI tools for every kind of work'}</h2>
                  <p className="hero-sub">{[countLabel(data.tools.length,'tool',lang), countLabel(data.skills.length,'skill',lang), countLabel(data.prompts.length,'prompt',lang), countLabel(domains.length,'domain',lang)].join(' · ')}</p>
                </div>
                <button className="soft-icon-btn" onClick={()=>history.push('/interests')} aria-label={t.myInterests}><IonIcon icon={optionsOutline}/></button>
              </div>
              <div className="feature-tiles">
                {(['skill','workflow'] as const).map(kind=>{
                  const matches=data.skills.filter(s=>(s.kind||'skill')===kind);
                  const item=matches.find(s=>s.top)||matches[0];
                  return item && <button key={kind} onClick={()=>setDetail({kind:'skill',item})}><small>{kind==='skill'?t.skills:t.workflows}</small><strong dir="auto">{item.name}</strong></button>;
                })}
                {latestStory && <a href={safeHttpUrl(latestStory.url)||undefined} target="_blank" rel="noopener noreferrer"><small>{t.news} · {fmtDate(latestStory.date,lang)}</small><strong dir="auto">{pick(latestStory.titleAr,latestStory.title,lang)}</strong></a>}
              </div>
            </section>
          )}

          {myMode && !hasInterests && (
            <div className="empty-card">
              <div className="empty-card-title">{t.pickInterests}</div>
              <div className="muted">{lang==='ar' ? 'اختار المجالات وأنواع المحتوى اللي تهمك، وإحنا نجهزلك صفحة على مقاسك.' : 'Choose the domains and content types you care about, and we will tailor a feed for you.'}</div>
              <IonButton expand="block" className="mt-12" onClick={()=>history.push('/interests')}>{t.pickInterests}</IonButton>
            </div>
          )}

          {myMode && hasInterests && (
            <div className="interest-summary">
              <div className="interest-chips">
                {interests.domains.map(id => { const d = domains.find(x=>x.id===id); return d && <span key={id} className="mini-pill"><DomainIcon id={id} size="sm" />{pick(d.ar,d.en,lang)}</span>; })}
                {interests.types.map(tp => <span key={tp} className="mini-pill">{typeLabel(tp, t)}</span>)}
              </div>
              <IonButton fill="clear" size="small" onClick={()=>history.push('/interests')}>{t.edit}</IonButton>
            </div>
          )}

          {!myMode && (
            <>
              {/* Domain picker: opens a sheet */}
              <div className="domain-picker-row">
                <button className="domain-picker" onClick={()=>setShowDomains(true)} aria-haspopup="dialog">
                  {currentDomain ? <DomainIcon id={currentDomain.id} size="lg" /> : <span className="dom-icon lg" style={{background:'var(--app-accent)'}} aria-hidden="true"><IonIcon icon={appsOutline} /></span>}
                  <span className="domain-picker-text">
                    <small>{t.domain}</small>
                    <strong>{currentDomain ? pick(currentDomain.ar,currentDomain.en,lang) : t.showAllDomains}</strong>
                    <span>{currentDomain ? countLabel(domainCounts[currentDomain.id] || 0, 'item', lang) : `${t.browseDomains} · ${countLabel(domains.length, 'domain', lang)}`}</span>
                  </span>
                  <IonIcon icon={chevronDownOutline} className="domain-picker-chevron" aria-hidden="true" />
                </button>
                {currentDomain && <button className="square-btn" onClick={()=>setDomain('all')} aria-label={t.showAllDomains} title={t.showAllDomains}><IonIcon icon={closeOutline} /></button>}
              </div>

              {/* Tool finder */}
              {browsing && (
                <button className="quick-action" onClick={()=>setShowAssistant(v=>!v)} aria-expanded={showAssistant}>
                  <span className="qa-icon"><IonIcon icon={sparklesOutline} /></span>
                  <span className="qa-text"><strong>{t.toolFinder}</strong><small>{t.toolFinderSub}</small></span>
                  <IonIcon icon={showAssistant ? closeOutline : chevronForwardOutline} className="res-chevron" />
                </button>
              )}
              {browsing && showAssistant && (
                <div className="assistant-card">
                  <div className="filter-row">
                    <span className="filter-label">{t.domain}</span>
                    <div className="chips-scroll">
                      <IonChip className={assistDomain==='all'?'chip-on':'chip-off'} onClick={()=>setAssistDomain('all')}><IonLabel>{t.all}</IonLabel></IonChip>
                      {domains.filter(d => data.tools.some(x => inDomainTool(x, d.id, domains))).map(d => (
                        <IonChip key={d.id} className={assistDomain===d.id?'chip-on':'chip-off'} onClick={()=>setAssistDomain(d.id)}><IonLabel>{pick(d.ar,d.en,lang)}</IonLabel></IonChip>
                      ))}
                    </div>
                  </div>
                  <div className="filter-row">
                    <span className="filter-label">{t.pricing}</span>
                    <div className="chips-scroll">
                      {pricingOptions.filter(p=>p.v!=='trial').map(p => (
                        <IonChip key={p.v} className={assistBudget===p.v?'chip-on':'chip-off'} onClick={()=>setAssistBudget(p.v as any)}><IonLabel>{lang==='ar'?p.ar:p.en}</IonLabel></IonChip>
                      ))}
                    </div>
                  </div>
                  <div className="assistant-results">
                    {!assistResults.length && <p className="muted">{lang==='ar'?'مفيش أدوات بالسعر ده في المجال ده. جرّب سعر تاني.':'No tools at this price in this domain. Try another price.'}</p>}
                    {assistResults.map(d => {
                      const k=itemKey(d); const it=d.item; const href=safeHttpUrl(it.link);
                      return (
                        <div key={k} className="assist-pick">
                          <button className="assist-pick-main" onClick={()=>setDetail(d)}>
                            <span className="res-title" style={{fontSize:15}}>{it.name}</span>
                            <span className="res-sub">{pick(it.good,it.goodEn,lang)}</span>
                          </button>
                          {href && <a className="assist-open" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${t.open} ${it.name}`}><IonIcon icon={openOutline} /></a>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Type tabs with counts */}
              <div className="type-tabs" role="tablist" aria-label={t.view}>
                {(['all', ...TYPE_ORDER] as const).map(tp => {
                  const n = tp === 'all' ? total : byType[tp].length;
                  if (tp !== 'all' && n === 0 && type !== tp) return null;
                  return (
                    <button key={tp} role="tab" aria-selected={type===tp} className={`type-tab ${type===tp?'on':''}`} onClick={()=>setType(tp)}>
                      {tp === 'all' ? t.all : typeLabel(tp, t)} <span className="type-count">{n}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Results toolbar */}
          <div className="results-bar">
            <span className="results-count">{countLabel(total, 'result', lang)}</span>
            <div className="results-actions">
              {anyFilter && <button className="pill-btn ghost" onClick={resetAll}>{t.resetFilters}</button>}
              <button className={`square-btn ${showFilters||filtersOn?'on':''}`} onClick={()=>setShowFilters(v=>!v)} aria-label={t.filters} aria-expanded={showFilters} title={t.filters}>
                <IonIcon icon={funnelOutline} />{filtersOn && <span className="dot" />}
              </button>
              <div className="layout-toggle" role="group" aria-label={lang==='ar'?'طريقة العرض':'Layout'}>
                <button className={!grid?'on':''} onClick={()=>toggleLayout(false)} aria-label={t.layoutList} aria-pressed={!grid} title={t.layoutList}><IonIcon icon={listOutline} /></button>
                <button className={grid?'on':''} onClick={()=>toggleLayout(true)} aria-label={t.layoutGrid} aria-pressed={grid} title={t.layoutGrid}><IonIcon icon={gridOutline} /></button>
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="filter-panel">
              <div className="filter-row">
                <span className="filter-label">{t.sort}</span>
                <div className="chips-scroll">
                  {[{v:'latest',ar:'الأحدث',en:'Latest'},{v:'name',ar:'الاسم',en:'Name'}].map(o => (
                    <IonChip key={o.v} className={sortBy===o.v?'chip-on':'chip-off'} onClick={()=>setSortBy(o.v as any)}><IonLabel>{lang==='ar'?o.ar:o.en}</IonLabel></IonChip>
                  ))}
                </div>
              </div>
              {(activeType==='tools' || activeType==='all') && (
                <div className="filter-row">
                  <span className="filter-label">{t.pricing}</span>
                  <div className="chips-scroll">
                    {pricingOptions.map(p => (
                      <IonChip key={p.v} className={pricing===p.v?'chip-on':'chip-off'} onClick={()=>setPricing(p.v as any)}><IonLabel>{lang==='ar'?p.ar:p.en}</IonLabel></IonChip>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Results */}
          {activeType === 'all' ? (
            TYPE_ORDER.filter(k => byType[k].length).map(k => {
              const items = byType[k];
              const preview = items.slice(0, grid ? 6 : 4);
              return (
                <section key={k} className="result-group">
                  <div className="section-head">
                    <span className="section-title">{typeLabel(k, t)} <span className="type-count">{items.length}</span></span>
                    {items.length > preview.length && !myMode && <button className="link-btn" onClick={()=>setType(k)}>{t.seeAll}</button>}
                  </div>
                  {renderRows(myMode ? items.slice(0, limit) : preview)}
                </section>
              );
            })
          ) : (
            <>
              {renderRows(visible.slice(0, limit))}
              {visible.length > limit && <IonButton expand="block" fill="outline" className="mt-12" onClick={()=>setLimit(l=>l+PAGE_SIZE)}>{t.showMore} ({visible.length - limit})</IonButton>}
            </>
          )}

          {(activeType === 'all' ? total === 0 : visible.length === 0) && (!myMode || hasInterests) && (
            <div className="empty-card center">
              <div className="empty-card-title">{t.noResults}</div>
              <div className="muted">{t.noResultsHint}</div>
              {anyFilter && <IonButton className="mt-12" fill="outline" onClick={resetAll}>{t.resetFilters}</IonButton>}
            </div>
          )}
        </div>

        <DetailSheet detail={detail} lang={lang} data={data} saved={detail ? isSaved(itemKey(detail)) : false}
          onSave={()=>detail && openSave(detail)} onClose={()=>setDetail(null)} onOpen={setDetail} onPickDomain={pickDomain} />
        <DomainSheet open={showDomains} onClose={()=>setShowDomains(false)} lang={lang} domains={domains} counts={domainCounts}
          total={data.tools.length + data.skills.length + data.prompts.length + data.models.length} value={domain} onSelect={pickDomain} />
      </IonContent>
    </IonPage>
  );
}

function InterestsPage({ lang, onOpenLang, domains, interests, toggleDomain, toggleType, clear }: {
  lang: Lang; onOpenLang:()=>void; domains: DataFile['workDomains']; interests: Interests;
  toggleDomain:(id:string)=>void; toggleType:(t:ResType)=>void; clear:()=>void;
}) {
  const t = UI[lang];
  const types: ResType[] = ['skills','workflows','agents','tools','local','prompts'];
  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{t.myInterests}</IonTitle>
          <IonButtons slot="end"><IonButton onClick={onOpenLang}><IonIcon slot="icon-only" icon={globeOutline} /></IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense"><IonToolbar><IonTitle size="large">{t.myInterests}</IonTitle></IonToolbar></IonHeader>
        <div className="page-pad">
          <p className="muted" style={{marginTop:4}}>{lang==='ar' ? 'اختار المجالات وأنواع المحتوى اللي تهمك، وهنستخدمها عشان نجهزلك صفحة «ليك».' : 'Choose the domains and content types you care about. We use them to tailor your For you page.'}</p>

          <div className="section-head"><span className="section-title">{t.domain}</span></div>
          <IonList inset className="native-list">
            {domains.map(d => { const on = interests.domains.includes(d.id); return (
              <IonItem key={d.id} button detail={false} onClick={()=>toggleDomain(d.id)}>
                <span slot="start"><DomainIcon id={d.id} size="sm" /></span>
                <IonLabel>{pick(d.ar,d.en,lang)}</IonLabel>
                <IonIcon slot="end" icon={on ? checkmarkCircle : ellipseOutline} color={on?'primary':'medium'} />
              </IonItem>
            ); })}
          </IonList>

          <div className="section-head"><span className="section-title">{t.view}</span></div>
          <IonList inset className="native-list">
            {types.map(tp => { const on = interests.types.includes(tp); return (
              <IonItem key={tp} button detail={false} onClick={()=>toggleType(tp)}>
                <IonLabel>{typeLabel(tp, t)}</IonLabel>
                <IonIcon slot="end" icon={on ? checkmarkCircle : ellipseOutline} color={on?'primary':'medium'} />
              </IonItem>
            ); })}
          </IonList>

          <IonButton expand="block" fill="outline" color="medium" onClick={clear} style={{marginTop:16}}>{t.clear}</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}

function SavedPage({ data, lang, onOpenLang, lists, createList, deleteList, isSaved, openSave }: {
  data: DataFile; lang: Lang; onOpenLang:()=>void; lists:FavList[]; createList:(n:string,c:string,i:string)=>void; deleteList:(id:string)=>void;
  isSaved:(k:string)=>boolean; openSave:(d:DetailItem)=>void;
}) {
  const t = UI[lang];
  const [active, setActive] = useState<string>('all');
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState(''); const [color, setColor] = useState(LIST_COLORS[0]); const [icon, setIcon] = useState(LIST_ICONS[0].id);
  const [detail, setDetail] = useState<DetailItem|null>(null);
  const all: DetailItem[] = [
    ...data.skills.map(item => ({kind:'skill' as const, item})),
    ...data.tools.map(item => ({kind:'tool' as const, item})),
    ...data.models.map(item => ({kind:'model' as const, item})),
    ...data.prompts.map(item => ({kind:'prompt' as const, item})),
  ];
  const activeList = lists.find(l=>l.id===active);
  const items = all.filter(d => {
    const k = itemKey(d);
    if (active === 'all') return isSaved(k);
    return activeList ? activeList.items.includes(k) : false;
  });

  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{t.favorites}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onOpenLang}><IonIcon slot="icon-only" icon={globeOutline} /></IonButton>
            <IonButton onClick={()=>setShowNew(true)}><IonIcon slot="icon-only" icon={addOutline} /></IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense"><IonToolbar><IonTitle size="large">{t.favorites}</IonTitle></IonToolbar></IonHeader>
        <div className="page-pad">
          <div className="chips-scroll">
            <IonChip className={active==='all'?'chip-on':'chip-off'} onClick={()=>setActive('all')}><IonLabel>{t.allItems}</IonLabel></IonChip>
            {lists.map(l => (
              <IonChip key={l.id} className={active===l.id?'chip-on':'chip-off'} onClick={()=>setActive(l.id)}>
                <IonIcon icon={iconForId(l.icon)} style={{color: active===l.id ? '#fff' : l.color}} />
                <IonLabel>{l.name}</IonLabel>
              </IonChip>
            ))}
          </div>

          {activeList && (
            <div className="list-head">
              <div className="list-head-left">
                <div className="list-icon lg" style={{background:activeList.color}}><IonIcon icon={iconForId(activeList.icon)} /></div>
                <div><div className="list-head-name">{activeList.name}</div><div className="muted small">{activeList.items.length}</div></div>
              </div>
              <IonButton fill="clear" color="danger" size="small" onClick={()=>{ deleteList(activeList.id); setActive('all'); }}><IonIcon icon={trashOutline} /></IonButton>
            </div>
          )}

          <IonList inset className="native-list res-list">
            {items.map(d => { const k=itemKey(d); return (
              <ResourceRow key={k} d={d} lang={lang} data={data} saved={isSaved(k)} onSave={()=>openSave(d)} onOpen={()=>setDetail(d)} />
            ); })}
            {!items.length && <div className="empty-inline">{t.noFavs}</div>}
          </IonList>
        </div>

        <IonModal isOpen={showNew} onDidDismiss={()=>setShowNew(false)} initialBreakpoint={0.7} breakpoints={[0,0.5,0.7,0.95]} className="sheet-modal">
          <IonHeader><IonToolbar>
            <IonTitle>{t.newList}</IonTitle>
            <IonButtons slot="end"><IonButton onClick={()=>setShowNew(false)}>{t.cancel}</IonButton></IonButtons>
          </IonToolbar></IonHeader>
          <IonContent>
            <div className="sheet-body">
              <IonList inset className="native-list">
                <IonItem><label className="list-name-field">{t.listName}<input placeholder={lang==='ar'?'مثال: للقراءة لاحقًا':'e.g. Read later'} value={name} onChange={e=>setName(e.target.value)} /></label></IonItem>
              </IonList>
              <div className="section-title" style={{marginTop:8}}>{t.color}</div>
              <div className="swatches">{LIST_COLORS.map(c => <button key={c} className={`swatch ${color===c?'on':''}`} style={{background:c}} onClick={()=>setColor(c)} aria-label={c} />)}</div>
              <div className="section-title" style={{marginTop:12}}>{t.icon}</div>
              <div className="icon-picks">{LIST_ICONS.map(ic => <button key={ic.id} className={`icon-pick ${icon===ic.id?'on':''}`} onClick={()=>setIcon(ic.id)}><IonIcon icon={ic.icon} /></button>)}</div>
              <IonButton expand="block" style={{marginTop:16}} onClick={()=>{ if(!name.trim()) return; createList(name,color,icon); setName(''); setShowNew(false); }}>{t.create}</IonButton>
            </div>
          </IonContent>
        </IonModal>

        <DetailSheet detail={detail} lang={lang} data={data} saved={detail ? isSaved(itemKey(detail)) : false} onSave={()=>detail && openSave(detail)} onClose={()=>setDetail(null)} onOpen={setDetail} />
      </IonContent>
    </IonPage>
  );
}

function NotificationsPage({ data, lang, onOpenLang, markSeen }: { data: DataFile; lang: Lang; onOpenLang:()=>void; markSeen:()=>void; }) {
  const t = UI[lang];
  useEffect(() => { markSeen(); }, [markSeen]);
  const news = [...(data.news || [])].sort((a,b)=> (b.date||'').localeCompare(a.date||''));
  const updates = [...(data.history || [])].sort((a,b)=> (b.date||'').localeCompare(a.date||''));
  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{t.news}</IonTitle>
          <IonButtons slot="end"><IonButton onClick={onOpenLang}><IonIcon slot="icon-only" icon={globeOutline} /></IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense"><IonToolbar><IonTitle size="large">{t.news}</IonTitle></IonToolbar></IonHeader>
        <div className="page-pad">
          <div className="notice-card">
            <IonIcon icon={sparklesOutline} />
            <div>
              <div className="notice-title">{lang==='ar'?'دليل التطبيقات':'App directory'}</div>
              <div className="muted small">{t.updated}: {fmtDate(data.meta?.lastUpdated, lang) || '-'}</div>
            </div>
          </div>

          <div className="section-head"><span className="section-title">{t.news}</span></div>
          <IonList inset className="native-list">
            {news.map((n,i) => {
              const href = safeHttpUrl(n.url);
              return (
                <IonItem key={n.id || i} button={!!href} detail={!!href} href={href || undefined} target={href? '_blank': undefined} rel={href?'noopener noreferrer':undefined}>
                  <IonLabel>
                    <h2 className="list-title">{pick((n as any).titleAr, n.title, lang)}</h2>
                    <p className="list-sub">{fmtDate(n.date, lang)} · {n.source || n.cat}</p>
                    {(n.summaryAr || n.summary) && <p className="list-sub">{pick(n.summaryAr, n.summary, lang)}</p>}
                  </IonLabel>
                </IonItem>
              );
            })}
            {!news.length && <IonItem><IonLabel className="muted">{t.noResults}</IonLabel></IonItem>}
          </IonList>

          <div className="section-head"><span className="section-title">{t.updates}</span></div>
          <IonList inset className="native-list">
            {updates.map((h, idx) => (
              <IonItem key={`${h.date}-${idx}`} lines="inset">
                <IonLabel>
                  <h2 className="list-title">{fmtDate(h.date, lang)} <IonBadge color={h.type==='auto-add'?'success':'medium'}>{h.type}</IonBadge></h2>
                  <p className="list-sub">{pick(h.summaryAr, h.summary, lang)}</p>
                </IonLabel>
              </IonItem>
            ))}
            {!updates.length && <IonItem><IonLabel className="muted">{t.noResults}</IonLabel></IonItem>}
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
}

function AboutPage({ data, lang, onOpenLang }: { data: DataFile; lang: Lang; onOpenLang:()=>void; }) {
  const t = UI[lang];
  const a = data.author;
  const name = pick(a?.name, a?.nameEn, lang) || (lang === 'ar' ? 'صاحب المشروع' : 'Project author');
  const title = pick(a?.title, a?.titleEn, lang);
  const bio = pick(a?.bio, a?.bioEn, lang);
  const tags = (lang === 'en' ? a?.tagsEn : a?.tags) || a?.tags || [];
  const location = pick(a?.location, a?.locationEn, lang);
  const emailHref = a?.email ? `mailto:${a.email}` : undefined;
  const telHref = a?.phone ? `tel:${a.phone.replace(/\s+/g,'')}` : undefined;
  const waHref = a?.whatsapp ? `https://wa.me/${a.whatsapp}` : undefined;
  const cvHref = a?.cvFile ? import.meta.env.BASE_URL + a.cvFile.replace(/^\//,'') : undefined;
  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{t.about}</IonTitle>
          <IonButtons slot="end"><IonButton onClick={onOpenLang}><IonIcon slot="icon-only" icon={globeOutline} /></IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense"><IonToolbar><IonTitle size="large">{t.about}</IonTitle></IonToolbar></IonHeader>
        <div className="page-pad">
          <div className="profile-hero">
            <IonAvatar className="profile-avatar"><div className="avatar-fallback">{(name || 'A').trim().slice(0,1)}</div></IonAvatar>
            <div className="profile-name">{name}</div>
            {title && <div className="profile-title">{title}</div>}
            {location && <div className="profile-location"><IonIcon icon={locationOutline} /> {location}</div>}
          </div>
          {bio && <div className="about-bio">{bio}</div>}
          {!!tags.length && <div className="chips-wrap" style={{margin:'10px 0 6px'}}>{tags.map(tag => <IonChip key={tag} className="chip-off"><IonLabel>{tag}</IonLabel></IonChip>)}</div>}
          <div className="section-head"><span className="section-title">{t.links}</span></div>
          <IonList inset className="native-list">
            {emailHref && <IonItem button detail={true} href={emailHref}><IonIcon icon={mailOutline} slot="start" color="primary" /><IonLabel>{a?.email}</IonLabel></IonItem>}
            {telHref && <IonItem button detail={true} href={telHref}><IonIcon icon={callOutline} slot="start" color="primary" /><IonLabel>{a?.phone}</IonLabel></IonItem>}
            {waHref && <IonItem button detail={true} href={waHref} target="_blank" rel="noopener noreferrer"><IonIcon icon={openOutline} slot="start" color="primary" /><IonLabel>WhatsApp</IonLabel></IonItem>}
            {(a?.links || []).map((l) => {
              const href = safeHttpUrl(l.url); if (!href) return null;
              const icon = /linkedin/i.test(l.label) ? logoLinkedin : /github/i.test(l.label) ? logoGithub : /portfolio|site|web/i.test(l.label) ? briefcaseOutline : openOutline;
              return <IonItem key={l.label + href} button detail={true} href={href} target="_blank" rel="noopener noreferrer"><IonIcon icon={icon} slot="start" color="primary" /><IonLabel>{l.label}</IonLabel></IonItem>;
            })}
            {cvHref && <IonItem button detail={true} href={cvHref} target="_blank" rel="noopener noreferrer"><IonIcon icon={documentTextOutline} slot="start" color="primary" /><IonLabel>{pick(a?.cvLabel, a?.cvLabelEn, lang) || 'CV'}</IonLabel></IonItem>}
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
}

function SettingsPage({ lang, onOpenLang, mode, setMode, data }: { lang: Lang; onOpenLang:()=>void; mode:ThemeMode; setMode:(v:ThemeMode)=>void; data:DataFile; }) {
  const t = UI[lang];
  return (
    <IonPage>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonTitle>{t.settings}</IonTitle>
          <IonButtons slot="end"><IonButton onClick={onOpenLang}><IonIcon slot="icon-only" icon={globeOutline} /></IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense"><IonToolbar><IonTitle size="large">{t.settings}</IonTitle></IonToolbar></IonHeader>
        <div className="page-pad">
          <IonList inset className="native-list">
            <IonItem button detail={false} onClick={onOpenLang}>
              <IonIcon icon={globeOutline} slot="start" color="primary" />
              <IonLabel>{t.language}</IonLabel>
              <IonNote slot="end">{lang === 'ar' ? 'العربية' : 'English'}</IonNote>
            </IonItem>
            <IonItem>
              <IonLabel>{t.theme}</IonLabel>
              <IonSegment slot="end" className="theme-seg" value={mode} onIonChange={e=>setMode((e.detail.value as ThemeMode)||'system')}>
                <IonSegmentButton value="system"><IonLabel>{t.system}</IonLabel></IonSegmentButton>
                <IonSegmentButton value="light"><IonLabel>{t.light}</IonLabel></IonSegmentButton>
                <IonSegmentButton value="dark"><IonLabel>{lang==='ar'?'داكن':'Dark'}</IonLabel></IonSegmentButton>
              </IonSegment>
            </IonItem>
            <IonItem button detail={true} routerLink="/interests">
              <IonIcon icon={optionsOutline} slot="start" color="primary" />
              <IonLabel>{t.myInterests}</IonLabel>
            </IonItem>
            <IonItem button detail={true} routerLink="/saved" lines="none">
              <IonIcon icon={bookmarkOutline} slot="start" color="primary" />
              <IonLabel>{t.favorites}</IonLabel>
            </IonItem>
          </IonList>

          <div className="section-head"><span className="section-title">{t.dailyAuto}</span></div>
          <IonList inset className="native-list">
            <IonItem><IonLabel className="muted">{t.updated}</IonLabel><IonNote slot="end">{fmtDate(data.meta?.lastUpdated, lang) || '-'}</IonNote></IonItem>
            <IonItem><IonLabel className="muted">{t.skills}</IonLabel><IonNote slot="end">{data.skills.length}</IonNote></IonItem>
            <IonItem><IonLabel className="muted">{t.tools}</IonLabel><IonNote slot="end">{data.tools.length}</IonNote></IonItem>
            <IonItem><IonLabel className="muted">{t.prompts}</IonLabel><IonNote slot="end">{data.prompts.length}</IonNote></IonItem>
            <IonItem><IonLabel className="muted">{t.local}</IonLabel><IonNote slot="end">{data.models.length}</IonNote></IonItem>
            <IonItem lines="none"><IonLabel className="muted">{lang==="ar"?"مجالات الشغل":"Work domains"}</IonLabel><IonNote slot="end">{(data.workDomains||[]).length}</IonNote></IonItem>
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
}

export default function App() {
  const { lang, setLang } = useLang();
  const { mode, setMode } = useTheme();
  const [data, setData] = useState<DataFile | null>(null);
  const [err, setErr] = useState<string>('');
  const [seenNewsDate, setSeenNewsDate] = useState<string>(() => localStorage.getItem(SEEN_NEWS_KEY) || '');
  const [showLang, setShowLang] = useState(false);
  const [saveTarget, setSaveTarget] = useState<DetailItem | null>(null);
  const listsApi = useLists();
  const interestsApi = useInterests();

  useEffect(() => { listsApi.ensureDefault(lang); }, []); // eslint-disable-line

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(import.meta.env.BASE_URL + 'data.json', { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (alive) setData(json);
      } catch (e: any) {
        if (alive) setErr(String(e?.message || e));
      }
    })();
    return () => { alive = false; };
  }, []);

  const latestNewsDate = useMemo(() => {
    const dates = (data?.news || []).map(n => n.date).filter(Boolean).sort();
    return dates[dates.length - 1] || '';
  }, [data]);
  const unread = latestNewsDate && latestNewsDate > seenNewsDate ? (data?.news || []).filter(n => n.date === latestNewsDate).length : 0;
  const markSeen = () => { if (!latestNewsDate) return; localStorage.setItem(SEEN_NEWS_KEY, latestNewsDate); setSeenNewsDate(latestNewsDate); };

  const openSave = (d: DetailItem) => { listsApi.ensureDefault(lang); setSaveTarget(d); };
  const openNotifs = () => { const el = document.querySelector('ion-tab-button[tab="notifications"]') as HTMLElement|null; el?.click(); };

  const loading = (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>{UI[lang].app}</IonTitle></IonToolbar></IonHeader>
      <IonContent><div className="page-pad"><p className="muted">{err ? err : (lang === 'ar' ? 'جارٍ التحميل...' : 'Loading...')}</p></div></IonContent>
    </IonPage>
  );

  return (
    <IonApp>
      <IonReactRouter history={appHistory}>
        {data ? (
          <IonTabs>
            <IonRouterOutlet>
              <Route exact path="/home" render={() => <HomePage data={data} lang={lang} onOpenLang={()=>setShowLang(true)} onOpenNotifs={openNotifs} unread={unread} interests={interestsApi.interests} isSaved={listsApi.isSaved} openSave={openSave} />} />
              <Route exact path="/interests" render={() => <InterestsPage lang={lang} onOpenLang={()=>setShowLang(true)} domains={data.workDomains||[]} interests={interestsApi.interests} toggleDomain={interestsApi.toggleDomain} toggleType={interestsApi.toggleType} clear={interestsApi.clear} />} />
              <Route exact path="/saved" render={() => <SavedPage data={data} lang={lang} onOpenLang={()=>setShowLang(true)} lists={listsApi.lists} createList={listsApi.createList} deleteList={listsApi.deleteList} isSaved={listsApi.isSaved} openSave={openSave} />} />
              <Route exact path="/notifications" render={() => <NotificationsPage data={data} lang={lang} onOpenLang={()=>setShowLang(true)} markSeen={markSeen} />} />
              <Route exact path="/about" render={() => <AboutPage data={data} lang={lang} onOpenLang={()=>setShowLang(true)} />} />
              <Route exact path="/settings" render={() => <SettingsPage lang={lang} onOpenLang={()=>setShowLang(true)} mode={mode} setMode={setMode} data={data} />} />
              <Route exact path="/"><Redirect to="/home" /></Route>
              <Route render={() => <Redirect to="/home" />} />
            </IonRouterOutlet>
            <IonTabBar slot="bottom" className="app-tabbar">
              <IonTabButton tab="home" href="/home"><IonIcon icon={homeOutline} /><IonLabel>{UI[lang].home}</IonLabel></IonTabButton>
              <IonTabButton tab="saved" href="/saved"><IonIcon icon={bookmarkOutline} /><IonLabel>{UI[lang].favorites}</IonLabel></IonTabButton>
              <IonTabButton tab="notifications" href="/notifications"><IonIcon icon={notificationsOutline} /><IonLabel>{UI[lang].news}</IonLabel>{unread>0 && <IonBadge color="danger">{unread>9?'9+':unread}</IonBadge>}</IonTabButton>
              <IonTabButton tab="about" href="/about"><IonIcon icon={personCircleOutline} /><IonLabel>{UI[lang].about}</IonLabel></IonTabButton>
              <IonTabButton tab="settings" href="/settings"><IonIcon icon={settingsOutline} /><IonLabel>{UI[lang].settings}</IonLabel></IonTabButton>
            </IonTabBar>
          </IonTabs>
        ) : loading}

        <LangSheet open={showLang} lang={lang} onClose={()=>setShowLang(false)} onSelect={setLang} />
        <SaveToListSheet
          open={!!saveTarget}
          onClose={()=>setSaveTarget(null)}
          lang={lang}
          lists={listsApi.lists}
          itemKeyStr={saveTarget ? itemKey(saveTarget) : ''}
          onToggle={listsApi.toggleInList}
          onCreate={(name,color,icon)=>listsApi.createList(name,color,icon,saveTarget ? [itemKey(saveTarget)] : [])}
        />
      </IonReactRouter>
    </IonApp>
  );
}
