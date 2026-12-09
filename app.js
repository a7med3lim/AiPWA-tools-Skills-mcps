(function () {
  'use strict';
  var KEY = 'skills.favs.v1';
  var D = null;
  var st = { tab: 'all', q: '', cat: 'all', plat: 'all', top: false, open: {} };
  var root = document.getElementById('root');
  var PL = { claude: 'Claude', codex: 'Codex', both: 'Claude + Codex' };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function norm(v) {
    return String(v).toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ؤئ]/g, 'ء');
  }
  function favs() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function setFavs(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function days(date) { return Math.round((new Date(D.meta.lastUpdated + 'T00:00:00Z') - new Date(date + 'T00:00:00Z')) / 86400000); }
  function isNew(s) { return !!s.added && days(s.added) <= 7; }
  function copy(text, btn) {
    function done() { var o = btn.textContent; btn.textContent = 'اتنسخ ✓'; btn.classList.add('is-done'); setTimeout(function () { btn.textContent = o; btn.classList.remove('is-done'); }, 1500); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); } else fallback();
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(t);
    }
  }

  function card(s, f) {
    var c = el('article', 'sk-card');
    var h = el('div', 'sk-head');
    h.appendChild(el('span', 'sk-num', s.n));
    var nm = el('h3', 'sk-name', s.name); nm.dir = 'ltr'; h.appendChild(nm);
    var on = f.indexOf(s.n) > -1;
    var fb = el('button', on ? 'sk-fav is-on' : 'sk-fav', on ? '★' : '☆');
    fb.type = 'button'; fb.setAttribute('aria-pressed', on); fb.setAttribute('aria-label', (on ? 'شيل من المفضلة: ' : 'ضيف للمفضلة: ') + s.name);
    fb.onclick = function () { var a = favs(); var i = a.indexOf(s.n); if (i > -1) a.splice(i, 1); else a.push(s.n); setFavs(a); render(); };
    h.appendChild(fb); c.appendChild(h);
    var b = el('div', 'sk-badges');
    var p = el('span', s.plat === 'both' ? 'sk-badge is-both' : 'sk-badge', PL[s.plat]); p.dir = 'ltr'; b.appendChild(p);
    if (s.top) b.appendChild(el('span', 'sk-badge is-top', 'أفضل اختيار'));
    if (s.archived) b.appendChild(el('span', 'sk-badge is-warn', 'ريبو مؤرشف'));
    if (s.paid) b.appendChild(el('span', 'sk-badge is-warn', 'الأداة بفلوس'));
    if (isNew(s)) b.appendChild(el('span', 'sk-badge is-new', 'جديد'));
    c.appendChild(b);
    var open = !!st.open[s.n];
    c.appendChild(el('p', open ? 'sk-desc is-open' : 'sk-desc', s.desc));
    if (s.desc.length > 150) { var m = el('button', 'sk-more', open ? 'أقل' : 'اقرأ أكتر'); m.type = 'button'; m.onclick = function () { st.open[s.n] = !open; render(); }; c.appendChild(m); }
    if (s.hint) { var hp = el('p', 'sk-hint'); hp.appendChild(el('span', null, 'التثبيت:')); var cd = el('code', null, s.hint); cd.dir = 'ltr'; hp.appendChild(cd); c.appendChild(hp); }
    var mt = el('p', 'sk-meta'); var st1 = el('span', null, '★ ' + s.stars); st1.dir = 'ltr'; mt.appendChild(st1);
    mt.appendChild(el('span', null, 'آخر تحديث ' + s.upd));
    if (s.lic) { var l = el('span', null, s.lic); l.dir = 'ltr'; mt.appendChild(l); }
    c.appendChild(mt);
    var ac = el('div', 'sk-actions');
    var a = el('a', 'sk-btn', 'افتح اللينك'); a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; ac.appendChild(a);
    var cb = el('button', 'sk-btn', 'انسخ اللينك'); cb.type = 'button'; cb.onclick = function () { copy(s.url, cb); }; ac.appendChild(cb);
    c.appendChild(ac);
    return c;
  }

  function chip(label, on, fn, extra, count) {
    var b = el('button', 'sk-chip' + (extra ? ' ' + extra : '') + (on ? ' is-on' : ''), label); b.type = 'button';
    if (count != null) b.appendChild(el('span', 'sk-chip-count', ' ' + count));
    b.onclick = fn; return b;
  }

  function notes() {
    var w = el('div', 'sk-notes');
    w.appendChild(el('h2', 'sk-h2', 'إزاي بيتحدث كل يوم'));
    w.appendChild(el('p', null, 'كل السكيلات في ملف واحد (data.json). كل يوم بيتعمل بحث جديد، واللي يتلاقى بيتضاف للملف بتاريخه وبيظهر في تبويب «جديد». التطبيق بيجيب أحدث نسخة من الملف أول ما تفتحه وإنت أونلاين.'));
    w.appendChild(el('h2', 'sk-h2', 'التثبيت: 3 أوامر بتغطي أغلب اللي فوق'));
    var ol = el('ol', 'sk-steps');
    D.installSteps.forEach(function (x) {
      var li = el('li'); li.appendChild(el('span', 'sk-step-title', x.title)); var c = el('code', null, x.cmd); c.dir = 'ltr'; li.appendChild(c);
      if (x.note) li.appendChild(el('span', 'sk-step-note', x.note)); ol.appendChild(li);
    });
    w.appendChild(ol);
    [['حاجات لازم تعرفها قبل ما تعتمد على أي سكيل', D.caveats], ['إزاي اتعمل البحث', D.researchNote]].forEach(function (g) {
      w.appendChild(el('h2', 'sk-h2', g[0])); var ul = el('ul', 'sk-bullets'); g[1].forEach(function (t) { ul.appendChild(el('li', null, t)); }); w.appendChild(ul);
    });
    return w;
  }

  function render() {
    var f = favs(), S = D.skills, C = D.categories;
    var fresh = S.filter(isNew);
    root.textContent = '';
    var hero = el('section', 'sk-hero'); var row = el('div', 'sk-hero-row');
    [[S.length, 'سكيل'], [C.length, 'أقسام'], [fresh.length, 'جديد الأسبوع']].forEach(function (x) { var d = el('div'); d.appendChild(el('strong', null, x[0])); d.appendChild(el('span', null, x[1])); row.appendChild(d); });
    hero.appendChild(row); hero.appendChild(el('p', 'sk-hero-note', 'البيانات متفحصة يوم ' + D.meta.lastUpdatedAr + '. الوصف من كلام كل ريبو، ومفيش سكيل اتجرب هنا.'));
    root.appendChild(hero);
    var nav = el('nav', 'sk-tabs'); nav.setAttribute('aria-label', 'أقسام التطبيق');
    [['all', 'القائمة'], ['new', 'جديد'], ['favs', 'المفضلة' + (f.length ? ' (' + f.length + ')' : '')], ['notes', 'ملاحظات']].forEach(function (t) {
      var b = el('button', st.tab === t[0] ? 'sk-tab is-on' : 'sk-tab', t[1]); b.type = 'button'; b.setAttribute('aria-pressed', st.tab === t[0]); b.onclick = function () { st.tab = t[0]; render(); }; nav.appendChild(b);
    });
    root.appendChild(nav);
    if (st.tab === 'notes') { root.appendChild(notes()); return; }
    if (st.tab === 'new') {
      var nw = el('div', 'sk-notes'); nw.appendChild(el('h2', 'sk-h2', 'جديد النهاردة'));
      nw.appendChild(el('p', null, fresh.length ? 'السكيلات دي اتضافت في آخر 7 أيام (آخر تحديث ' + D.meta.lastUpdatedAr + ').' : 'مفيش جديد في آخر 7 أيام. آخر تحديث للبيانات ' + D.meta.lastUpdatedAr + '.'));
      root.appendChild(nw);
      if (fresh.length) { var nl = el('div', 'sk-list'); fresh.forEach(function (s) { nl.appendChild(card(s, f)); }); root.appendChild(nl); }
      return;
    }
    var sw = el('div', 'sk-search'); var inp = el('input'); inp.type = 'search'; inp.value = st.q; inp.placeholder = 'دوّر باسم السكيل أو بكلمة في الوصف'; inp.setAttribute('aria-label', 'بحث في السكيلات');
    inp.oninput = function () { st.q = inp.value; var pos = inp.selectionStart; render(); var n = root.querySelector('.sk-search input'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    sw.appendChild(inp);
    if (st.q) { var x = el('button', 'sk-clear', '×'); x.type = 'button'; x.setAttribute('aria-label', 'امسح البحث'); x.onclick = function () { st.q = ''; render(); }; sw.appendChild(x); }
    root.appendChild(sw);
    var counts = {}; S.forEach(function (s) { counts[s.cat] = (counts[s.cat] || 0) + 1; });
    var r1 = el('div', 'sk-chips'); r1.setAttribute('role', 'group'); r1.setAttribute('aria-label', 'تصفية بالقسم');
    r1.appendChild(chip('الكل', st.cat === 'all', function () { st.cat = 'all'; render(); }));
    C.forEach(function (c) { r1.appendChild(chip(c.ar, st.cat === c.id, function () { st.cat = c.id; render(); }, '', counts[c.id] || 0)); });
    root.appendChild(r1);
    var r2 = el('div', 'sk-chips'); r2.setAttribute('role', 'group'); r2.setAttribute('aria-label', 'تصفية بالمنصة');
    [['all', 'المنصتين'], ['claude', 'Claude'], ['codex', 'Codex']].forEach(function (p) { r2.appendChild(chip(p[1], st.plat === p[0], function () { st.plat = p[0]; render(); })); });
    var tb = chip('★ أفضل اختيار بس', st.top, function () { st.top = !st.top; render(); }, 'is-top'); tb.setAttribute('aria-pressed', st.top); r2.appendChild(tb);
    root.appendChild(r2);
    var q = norm(st.q.trim());
    var list = S.filter(function (s) {
      if (st.cat !== 'all' && s.cat !== st.cat) return false;
      if (st.plat !== 'all' && s.plat !== st.plat && s.plat !== 'both') return false;
      if (st.top && !s.top) return false;
      if (st.tab === 'favs' && f.indexOf(s.n) < 0) return false;
      return !q || norm(s.name + ' ' + s.desc + ' ' + s.url).indexOf(q) > -1;
    });
    var cn = 'بيبان ' + list.length + ' من ' + S.length;
    if (st.cat !== 'all') cn += ' · ' + C.filter(function (c) { return c.id === st.cat; })[0].ar;
    root.appendChild(el('p', 'sk-count', cn));
    if (list.length) { var L = el('div', 'sk-list'); list.forEach(function (s) { L.appendChild(card(s, f)); }); root.appendChild(L); }
    else root.appendChild(el('p', 'sk-empty', st.tab === 'favs' ? 'مفيش سكيلات في المفضلة لسه. دوس ☆ على أي سكيل يتحفظ هنا.' : 'مفيش نتيجة للبحث ده. جرّب كلمة تانية أو شيل الفلاتر.'));
  }

  fetch('data.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    D = d;
    document.getElementById('fact').textContent = 'آخر تحديث ' + d.meta.lastUpdatedAr;
    document.getElementById('intro').textContent = d.skills.length + ' سكيل وأداة لـ Claude و Codex، في ' + d.categories.length + ' أقسام. بتتحدث كل يوم.';
    document.getElementById('foot').textContent = 'الوصف مكتوب من كلام كل ريبو، ومفيش سكيل اتثبت أو اتجرب. الأرقام والتواريخ من فحص ' + d.meta.lastUpdatedAr + '.';
    render();
  }).catch(function () { root.textContent = 'مقدرتش أحمّل البيانات. اتأكد من النت وجرّب تاني.'; });

  // install
  var deferred = null, ib = document.getElementById('install');
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; ib.hidden = false; });
  ib.onclick = function () { if (!deferred) return; deferred.prompt(); deferred.userChoice.then(function () { deferred = null; ib.hidden = true; }); };
  window.addEventListener('appinstalled', function () { ib.hidden = true; });
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) document.getElementById('ios').hidden = false;

  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js'); });
})();
