(function () {
  'use strict';
  var KEY = 'skills.favs.v1';
  var LKEY = 'skills.lang.v1';
  var D = null;
  var lang = 'ar';
  try { if (localStorage.getItem(LKEY) === 'en') lang = 'en'; } catch (e) {}
  var st = { tab: 'all', q: '', cat: 'all', plat: 'all', top: false, sort: 0, price: false, pcat: 'all', mine: 'fav', ncat: 'all', dir: 0, page: 1 };
  var PAGE = 12;
  var LISTS = 'skills.lists.v1';
  var T = {
    ar: { title: 'كل الـSkills', updated: 'آخر تحديث ', intro: function (n, c) { return n + ' سكيل وأداة لـ Claude و Codex، في ' + c + ' أقسام. بتتحدث كل يوم.'; }, foot: function (d) { return 'الوصف مكتوب من كلام كل ريبو، ومفيش سكيل اتثبت أو اتجرب. الأرقام والتواريخ من فحص ' + d + '.'; }, install: 'ثبّت التطبيق', ios: 'على الآيفون: دوس زر المشاركة في سفاري، وبعدين «إضافة إلى الشاشة الرئيسية».', loading: 'بيحمّل...', fail: 'مقدرتش أحمّل البيانات. اتأكد من النت وجرّب تاني.', skill: 'سكيل', sections: 'أقسام', weekNew: 'جديد الأسبوع', heroNote: function (d) { return 'البيانات متفحصة يوم ' + d + '. الوصف من كلام كل ريبو، ومفيش سكيل اتجرب هنا.'; }, navLabel: 'أقسام التطبيق', tabs: ['القائمة', 'جديد', 'المفضلة', 'ملاحظات'], searchPh: 'دوّر باسم السكيل', searchLabel: 'بحث في السكيلات', clear: 'امسح البحث', all: 'الكل', both: 'المنصتين', top: '★ أفضل اختيار بس', byCat: 'تصفية بالقسم', byPlat: 'تصفية بالمنصة', showing: function (a, b) { return 'بيبان ' + a + ' من ' + b; }, emptyFav: 'مفيش سكيلات في المفضلة لسه. دوس ☆ على أي سكيل يتحفظ هنا.', empty: 'مفيش نتيجة للبحث ده. جرّب كلمة تانية أو شيل الفلاتر.', newH: 'جديد النهاردة', newYes: function (d) { return 'السكيلات دي اتضافت في آخر 7 أيام (آخر تحديث ' + d + ').'; }, newNo: function (d) { return 'مفيش جديد في آخر 7 أيام. آخر تحديث للبيانات ' + d + '.'; }, favOn: 'شيل من المفضلة: ', favOff: 'ضيف للمفضلة: ', bestPick: 'أفضل اختيار', archived: 'ريبو مؤرشف', paid: 'الأداة بفلوس', isNew: 'جديد', more: 'اقرأ أكتر', less: 'أقل', installLbl: 'التثبيت:', updLbl: 'آخر تحديث ', notRepo: 'مش ريبو', open: 'افتح اللينك', copy: 'انسخ اللينك', copied: 'اتنسخ ✓', daily: 'إزاي بيتحدث كل يوم', dailyP: 'كل السكيلات في ملف واحد (data.json). كل يوم بيتعمل بحث جديد، واللي يتلاقى بيتضاف للملف بتاريخه وبيظهر في تبويب «جديد». التطبيق بيجيب أحدث نسخة من الملف أول ما تفتحه وإنت أونلاين.', installH: 'التثبيت: 3 أوامر بتغطي أغلب اللي فوق', cavH: 'حاجات لازم تعرفها قبل ما تعتمد على أي سكيل', resH: 'إزاي اتعمل البحث', langBtn: 'EN', themeDark: 'الوضع الليلي', themeLight: 'الوضع النهاري', hi: 'أهلاً', comma: '، ', tabsN: ['المكتبة', 'برومبتات', 'الأخبار', 'المفضلة', 'عن الخدمة'], newsH: 'أخبار AI', newsP: 'آخر أخبار AI في التصميم والكود، ومعاها Claude و Codex و Figma. كل خبر بلينك مصدره الأصلي.', newsAll: 'الكل', openSrc: 'افتح المصدر', newChip: 'جديد الأسبوع', whatsapp: 'واتساب', aboutH: 'About', byline: 'الموقع ده من تصميم وبرمجة', contact: 'تواصل', call: 'اتصل', emailLbl: 'إيميل', sort: 'الترتيب', sorts: ['الافتراضي', 'النجوم', 'آخر تحديث', 'الاسم'], priceH: 'السعر', priceAny: 'الكل', pricePaid: 'أداة مدفوعة وراها', priceNote: 'متعلّم بس لما اتأكدنا منه. اللي مش متعلّم مش معناه مجاني.', myFav: 'المفضلة', newList: '+ قايمة', listName: 'اسم القايمة', create: 'اعمل القايمة', rename: 'غيّر الاسم', save: 'احفظ', del: 'امسح القايمة', delConfirm: 'اضغط تاني للتأكيد', addToList: 'ضيف لقايمة', emptyList: 'القايمة فاضية. افتح أي سكيل وضيفه من «ضيف لقايمة».', share: 'شارك القايمة', shared: 'اتنسخت القايمة', noLists: 'اعمل قايمة وضيف فيها السكيلات اللي تهمك.', inList: 'في القايمة', listCount: function (n) { return n + ' سكيل'; }, promptsH: 'مكتبة الـ prompts', promptsP: 'قوالب كتبناها احنا، مش مجربة على موديل معين. غيّر اللي بين الأقواس [ ] بمعلوماتك.', template: 'قالب', copyPrompt: 'انسخ الـ prompt', totd: 'سكيل النهاردة', pAll: 'الكل',  filters: 'الفلاتر', done: 'تمام', reset: 'مسح الفلاتر', close: 'قفل', details: 'التفاصيل', platform: 'المنصة', show: function (n) { return 'اعرض ' + n + ' نتيجة'; }, langLbl: 'Switch to English', titlesN: ['مكتبة السكيلات', 'برومبتات جاهزة', 'أخبار AI', 'المفضلة', 'عن الخدمة'], noPrompts: 'مفيش prompts في ملف البيانات.', noNews: 'مفيش أخبار في ملف البيانات.', retry: 'جرّب تاني', newListTitle: 'قايمة جديدة', bannerSkills: function (s) { return s + ' سكيل جديد النهاردة'; }, bannerNews: function (n) { return n + ' أخبار النهاردة'; }, prev: 'السابق', next: 'التالي', of: ' من ', contactH: 'تواصل', linksH: 'لينكات', waL: 'واتساب', mailL: 'إيميل', telL: 'موبايل', cvSub: 'ملف PDF', openApp: 'افتح', months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] },
    en: { title: 'All the Skills', updated: 'Last updated ', intro: function (n, c) { return n + ' skills and tools for Claude and Codex, in ' + c + ' sections. Updated daily.'; }, foot: function (d) { return 'Each description is written from its repo\'s own README. None was installed or tried here. Numbers and dates are from the check on ' + d + '.'; }, install: 'Install the app', ios: 'On iPhone: tap the Share button in Safari, then "Add to Home Screen".', loading: 'Loading...', fail: 'Could not load the data. Check your connection and try again.', skill: 'skills', sections: 'sections', weekNew: 'new this week', heroNote: function (d) { return 'Data checked on ' + d + '. Descriptions come from each repo, and no skill was tried here.'; }, navLabel: 'App sections', tabs: ['List', 'New', 'Favourites', 'Notes'], searchPh: 'Search skills', searchLabel: 'Search skills', clear: 'Clear search', all: 'All', both: 'Both', top: '★ Top picks only', byCat: 'Filter by section', byPlat: 'Filter by platform', showing: function (a, b) { return 'Showing ' + a + ' of ' + b; }, emptyFav: 'No favourites yet. Tap ☆ on any skill to save it here.', empty: 'No results. Try another word or clear the filters.', newH: 'New today', newYes: function (d) { return 'These skills were added in the last 7 days (last update ' + d + ').'; }, newNo: function (d) { return 'Nothing new in the last 7 days. Data last updated ' + d + '.'; }, favOn: 'Remove from favourites: ', favOff: 'Add to favourites: ', bestPick: 'Top pick', archived: 'Archived repo', paid: 'Tool is paid', isNew: 'New', more: 'Read more', less: 'Less', installLbl: 'Install:', updLbl: 'Last updated ', notRepo: 'Not a repo', open: 'Open link', copy: 'Copy link', copied: 'Copied ✓', daily: 'How it updates every day', dailyP: 'All skills live in one file (data.json). A new search runs every day, and what it finds is added to the file with its date and shows up in the New tab. The app fetches the latest file whenever you open it online.', installH: 'Install: 3 commands cover most of the list', cavH: 'Things to know before you rely on any skill', resH: 'How the search was done', langBtn: 'ع', themeDark: 'Dark mode', themeLight: 'Light mode', hi: 'Hi', comma: ', ', tabsN: ['Library', 'Prompts', 'News', 'Saved', 'About'], newsH: 'AI News', newsP: 'Recent AI news in design, coding, Claude, Codex and Figma. Every item links to its original source.', newsAll: 'All', openSrc: 'Open source', newChip: 'New this week', whatsapp: 'WhatsApp', aboutH: 'عنّي', byline: 'الموقع ده من تصميم وبرمجة', contact: 'تواصل', call: 'اتصل', emailLbl: 'إيميل', sort: 'Sort', sorts: ['Default', 'Stars', 'Recently updated', 'Name'], priceH: 'Price', priceAny: 'All', pricePaid: 'Paid tool behind it', priceNote: 'Marked only where verified. Unmarked does not mean free.', myFav: 'Favourites', newList: '+ List', listName: 'List name', create: 'Create list', rename: 'Rename', save: 'Save', del: 'Delete list', delConfirm: 'Tap again to confirm', addToList: 'Add to list', emptyList: 'This list is empty. Open any skill and add it with "Add to list".', share: 'Share list', shared: 'List copied', noLists: 'Create a list and add the skills you care about.', inList: 'In list', listCount: function (n) { return n + (n === 1 ? ' skill' : ' skills'); }, promptsH: 'Prompt library', promptsP: 'Templates we wrote, not tested on a specific model. Replace what is in [brackets] with your details.', template: 'Template', copyPrompt: 'Copy prompt', totd: 'Skill of the day', pAll: 'All',  filters: 'Filters', done: 'Done', reset: 'Clear filters', close: 'Close', details: 'Details', platform: 'Platform', show: function (n) { return 'Show ' + n + ' results'; }, langLbl: 'التبديل للعربي', titlesN: ['Skills Library', 'Prompt Library', 'AI News', 'Saved', 'About this app'], noPrompts: 'No prompts in the data file.', noNews: 'No news in the data file.', retry: 'Try again', newListTitle: 'New list', bannerSkills: function (s) { return s + ' new skills today'; }, bannerNews: function (n) { return n + ' news today'; }, prev: 'Previous', next: 'Next', of: ' of ', contactH: 'Contact', linksH: 'Links', waL: 'WhatsApp', mailL: 'Email', telL: 'Phone', cvSub: 'PDF file', openApp: 'Open', months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }
  };
  function t() { return T[lang]; }
  function pick(ar, en) { return lang === 'en' && en ? en : ar; }
  function fmt(iso) { var m = /^(\d+)-(\d+)-(\d+)$/.exec(iso || ''); if (!m) return ''; var d = +m[3], mo = t().months[+m[2] - 1], y = m[1]; return lang === 'en' ? mo + ' ' + d + ', ' + y : d + ' ' + mo + ' ' + y; }
  var PL = { claude: 'Claude', codex: 'Codex', both: 'Claude + Codex' };
  var ICONS = {
    all: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    'new': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    favs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.9l6.1-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    notes: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4.5 20c1.4-3.6 4.2-5.5 7.5-5.5S18.1 16.4 19.5 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    prompts: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v10H10l-4 4v-4H5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    mine: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.5L7 20z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    news: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 9.5h10M7 13h10M7 16.5h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  var root = document.getElementById('root');
  var tabsEl = document.getElementById('tabs');
  var sheetHost = document.getElementById('sheet');

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function norm(v) {
    return String(v).toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ؤئ]/g, 'ء');
  }
  function favs() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function setFavs(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function toggleFav(n) { var a = favs(); var i = a.indexOf(n); if (i > -1) a.splice(i, 1); else a.push(n); setFavs(a); return i < 0; }
  function days(date) { return Math.round((new Date(D.meta.lastUpdated + 'T00:00:00Z') - new Date(date + 'T00:00:00Z')) / 86400000); }
  function isNew(s) { return !!s.added && days(s.added) <= 7; }
  function dateStr() { return fmt(D.meta.lastUpdated); }
  function catName(c) { return pick(c.ar, c.en); }
  function lists() { try { var a = JSON.parse(localStorage.getItem(LISTS) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function setLists(a) { try { localStorage.setItem(LISTS, JSON.stringify(a)); } catch (e) {} }
  function listById(id) { return lists().filter(function (l) { return l.id === id; })[0]; }
  function starsNum(x) { var m = /([\d.]+)\s*([km]?)/i.exec(x || ''); if (!m) return 0; var v = parseFloat(m[1]); return m[2].toLowerCase() === 'k' ? v * 1000 : m[2].toLowerCase() === 'm' ? v * 1000000 : v; }
  function starsShow(x) { return lang === 'en' ? String(x).replace(/\s*\([^)]*\)/, '') : x; }
  function skillByN(n) { return D.skills.filter(function (s) { return s.n === n; })[0]; }
  function buzz() { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} }

  function copy(text, btn) {
    function done() { var o = btn.textContent; btn.textContent = t().copied; btn.classList.add('is-done'); setTimeout(function () { btn.textContent = o; btn.classList.remove('is-done'); }, 1500); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); } else fallback();
    function fallback() {
      var x = document.createElement('textarea'); x.value = text; x.style.position = 'fixed'; x.style.opacity = '0'; document.body.appendChild(x); x.select();
      try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(x);
    }
  }

  /* ---------- bottom sheet ---------- */
  var sheet = null;
  function closeSheet(fromPop) {
    if (!sheet) return;
    var s = sheet; sheet = null;
    if (!fromPop && history.state && history.state.sheet) { try { history.back(); } catch (e) {} }
    s.back.classList.remove('is-open'); s.panel.classList.remove('is-open'); s.panel.style.transform = '';
    document.documentElement.classList.remove('ap-lock');
    setTimeout(function () { if (s.back.parentNode) s.back.parentNode.removeChild(s.back); if (s.opener && s.opener.focus) { try { s.opener.focus({ preventScroll: true }); } catch (e) {} } }, 260);
  }
  function openSheet(title, build, opener) {
    if (typeof hideBanner === 'function') hideBanner(true);
    var had = !!sheet;
    if (sheet) closeSheet(true);
    var back = el('div', 'ap-back');
    var panel = el('div', 'ap-sheet'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', title);
    var grab = el('div', 'ap-grab'); grab.appendChild(el('span', 'ap-handle'));
    var head = el('div', 'ap-sheet-head'); head.appendChild(el('h2', 'ap-sheet-title', title));
    var x = el('button', 'ap-x', '×'); x.type = 'button'; x.setAttribute('aria-label', t().close); x.onclick = function () { closeSheet(); }; head.appendChild(x);
    var body = el('div', 'ap-sheet-body'); build(body);
    panel.appendChild(grab); panel.appendChild(head); panel.appendChild(body); back.appendChild(panel);
    back.onclick = function (e) { if (e.target === back) closeSheet(); };
    sheetHost.appendChild(back);
    document.documentElement.classList.add('ap-lock');
    sheet = { back: back, panel: panel, opener: opener };
    try { if (had) history.replaceState({ sheet: 1 }, ''); else history.pushState({ sheet: 1 }, ''); } catch (e) {}
    requestAnimationFrame(function () { requestAnimationFrame(function () { back.classList.add('is-open'); panel.classList.add('is-open'); x.focus({ preventScroll: true }); }); });
    // swipe down to close
    var y0 = null, dy = 0;
    function start(e) { if (body.scrollTop > 0 && !grab.contains(e.target) && !head.contains(e.target)) return; y0 = e.touches[0].clientY; dy = 0; panel.style.transition = 'none'; }
    function move(e) { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0) panel.style.transform = 'translateY(' + dy + 'px)'; }
    function end() { if (y0 == null) return; y0 = null; panel.style.transition = ''; if (dy > 90) closeSheet(); else panel.style.transform = ''; }
    panel.addEventListener('touchstart', start, { passive: true }); panel.addEventListener('touchmove', move, { passive: true }); panel.addEventListener('touchend', end);
  }
  window.addEventListener('popstate', function () { if (sheet) closeSheet(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet) closeSheet(); });

  function badges(s) {
    var b = el('div', 'sk-badges');
    var p = el('span', s.plat === 'both' ? 'sk-badge is-both' : 'sk-badge', PL[s.plat]); p.dir = 'ltr'; b.appendChild(p);
    if (s.top) b.appendChild(el('span', 'sk-badge is-top', t().bestPick));
    if (s.archived) b.appendChild(el('span', 'sk-badge is-warn', t().archived));
    if (s.paid) b.appendChild(el('span', 'sk-badge is-warn', t().paid));
    if (isNew(s)) b.appendChild(el('span', 'sk-badge is-new', t().isNew));
    return b;
  }
  function metaLine(s) {
    var mt = el('p', 'sk-meta');
    if (s.stars) { var a = el('span', null, '★ ' + starsShow(s.stars)); a.dir = 'ltr'; mt.appendChild(a); }
    var u = s.upd ? fmt(s.upd) : '';
    if (u) mt.appendChild(el('span', null, t().updLbl + u));
    else if (!s.upd) mt.appendChild(el('span', null, t().notRepo));
    if (s.lic) { var l = el('span', null, s.lic); l.dir = 'ltr'; mt.appendChild(l); }
    return mt;
  }

  function openDetail(s, opener) {
    openSheet(s.name, function (body) {
      body.appendChild(badges(s));
      body.appendChild(el('p', 'sk-full', pick(s.desc, s.en)));
      var h = pick(s.hint, s.hint_en);
      if (h) { var hp = el('p', 'sk-hint'); hp.appendChild(el('span', null, t().installLbl)); var cd = el('code', null, h); cd.dir = 'ltr'; hp.appendChild(cd); body.appendChild(hp); }
      var ml = metaLine(s); if (ml.children.length) body.appendChild(ml);
      var ac = el('div', 'sk-actions');
      var a = el('a', 'sk-btn is-primary', t().open); a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; ac.appendChild(a);
      var cb = el('button', 'sk-btn', t().copy); cb.type = 'button'; cb.onclick = function () { copy(s.url, cb); }; ac.appendChild(cb);
      var al = el('button', 'sk-btn', t().addToList); al.type = 'button'; al.onclick = function () { openListPicker(s, al); }; ac.appendChild(al);
      body.appendChild(ac);
    }, opener);
    var sh = sheet.panel.querySelector('.ap-sheet-title'); sh.dir = 'ltr';
  }

  /* ---------- list ---------- */
  function card(s) {
    var f = favs();
    var c = el('article', 'sk-card'); c.tabIndex = 0; c.setAttribute('role', 'button');
    c.onclick = function () { openDetail(s, c); };
    c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(s, c); } };
    var h = el('div', 'sk-head');
    h.appendChild(el('span', 'sk-num', s.n));
    var nm = el('h3', 'sk-name', s.name); nm.dir = 'ltr'; h.appendChild(nm);
    var on = f.indexOf(s.n) > -1;
    var fb = el('button', on ? 'sk-fav is-on' : 'sk-fav', on ? '★' : '☆');
    fb.type = 'button'; fb.setAttribute('aria-pressed', on); fb.setAttribute('aria-label', (on ? t().favOn : t().favOff) + s.name);
    fb.onclick = function (e) { e.stopPropagation(); buzz(); toggleFav(s.n); if (st.tab === 'mine') { render(false); } else { renderTabs(); fb.className = 'sk-fav is-on pop'; var now = favs().indexOf(s.n) > -1; fb.className = now ? 'sk-fav is-on pop' : 'sk-fav'; fb.textContent = now ? '★' : '☆'; fb.setAttribute('aria-pressed', now); } };
    h.appendChild(fb); c.appendChild(h);
    c.appendChild(badges(s));
    c.appendChild(el('p', 'sk-desc', pick(s.desc, s.en)));
    return c;
  }

  function sortFn() {
    if (st.sort === 1) return function (a, b) { return starsNum(b.stars) - starsNum(a.stars); };
    if (st.sort === 2) return function (a, b) { return (b.upd || '').localeCompare(a.upd || ''); };
    if (st.sort === 3) return function (a, b) { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); };
    return function (a, b) { return a.n - b.n; };
  }
  function filtered() {
    var q = norm(st.q.trim());
    return D.skills.filter(function (s) {
      if (st.cat === '__new' && !isNew(s)) return false;
      if (st.cat !== 'all' && st.cat !== '__new' && s.cat !== st.cat) return false;
      if (st.plat !== 'all' && s.plat !== st.plat && s.plat !== 'both') return false;
      if (st.top && !s.top) return false;
      if (st.price && s.price !== 'paid-tool') return false;
      return !q || norm(s.name + ' ' + pick(s.desc, s.en) + ' ' + s.url).indexOf(q) > -1;
    }).sort(sortFn());
  }
  var listBox = null, countEl = null;
  var pool = [], pagerEl = null;
  function fillCard(c, s) {
    c.textContent = '';
    var f = favs();
    c.setAttribute('aria-label', s.name);
    var h = el('div', 'sk-head');
    h.appendChild(el('span', 'sk-num', s.n));
    var nm = el('h3', 'sk-name', s.name); nm.dir = 'ltr'; h.appendChild(nm);
    var on = f.indexOf(s.n) > -1;
    var fb = el('button', on ? 'sk-fav is-on' : 'sk-fav', on ? '★' : '☆');
    fb.type = 'button'; fb.setAttribute('aria-pressed', on); fb.setAttribute('aria-label', (on ? t().favOn : t().favOff) + s.name);
    fb.onclick = function (e) { e.stopPropagation(); buzz(); toggleFav(s.n); if (st.tab === 'mine') { render(false); } else { renderTabs(); var now = favs().indexOf(s.n) > -1; fb.className = now ? 'sk-fav is-on pop' : 'sk-fav'; fb.textContent = now ? '★' : '☆'; fb.setAttribute('aria-pressed', now); } };
    h.appendChild(fb); c.appendChild(h);
    c.appendChild(badges(s));
    c.appendChild(el('p', 'sk-desc', pick(s.desc, s.en)));
    c.onclick = function () { openDetail(s, c); };
    c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(s, c); } };
  }
  function renderList(animate) {
    var list = filtered(), L = t();
    var pages = Math.max(1, Math.ceil(list.length / PAGE));
    if (st.page > pages) st.page = pages;
    if (st.page < 1) st.page = 1;
    var start = (st.page - 1) * PAGE;
    var items = list.slice(start, start + PAGE);
    var cn = L.showing(items.length, list.length);
    if (st.cat !== 'all' && st.cat !== '__new') cn += ' · ' + catName(D.categories.filter(function (c) { return c.id === st.cat; })[0]);
    countEl.textContent = cn;
    listBox.textContent = '';
    if (!items.length) { listBox.appendChild(el('p', 'sk-empty', L.empty)); }
    else {
      if (!pool.length) { for (var i = 0; i < PAGE; i++) { var c0 = el('article', 'sk-card'); c0.tabIndex = 0; c0.setAttribute('role', 'button'); pool.push(c0); } }
      items.forEach(function (s, i) {
        var c = pool[i];
        fillCard(c, s);
        c.classList.remove('is-out');
        c.style.animationDelay = (animate ? i * 60 : Math.min(i, 8) * 60) + 'ms';
        c.classList.remove('is-in'); void c.offsetWidth; c.classList.add('is-in');
        listBox.appendChild(c);
      });
    }
    if (pagerEl && pagerEl.parentNode) pagerEl.parentNode.removeChild(pagerEl);
    pagerEl = pager(list.length);
    if (pagerEl) listBox.parentNode.insertBefore(pagerEl, listBox.nextSibling);
  }
  function pager(total) {
    var pages = Math.max(1, Math.ceil(total / PAGE));
    if (pages <= 1) return null;
    var w = el('div', 'sk-pager');
    var mk = function (dirn) {
      var b = el('button', 'sk-pg-btn'); b.type = 'button';
      b.innerHTML = dirn < 0
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      b.setAttribute('aria-label', dirn < 0 ? t().prev : t().next);
      b.disabled = dirn < 0 ? st.page <= 1 : st.page >= pages;
      b.onclick = function () { goPage(st.page + dirn); };
      return b;
    };
    w.appendChild(mk(-1));
    var mid = el('div', 'sk-pg-mid');
    if (pages <= 5) {
      for (var i = 1; i <= pages; i++) {
        (function (p) {
          var d = el('button', 'sk-dot' + (p === st.page ? ' is-on' : '')); d.type = 'button';
          d.setAttribute('aria-label', p + t().of + pages); d.onclick = function () { goPage(p); };
          mid.appendChild(d);
        })(i);
      }
    } else {
      var first = Math.min(Math.max(1, st.page - 2), pages - 4);
      for (var q = first; q < first + 5; q++) {
        (function (p2) {
          var d2 = el('button', 'sk-dot' + (p2 === st.page ? ' is-on' : '')); d2.type = 'button';
          d2.setAttribute('aria-label', p2 + t().of + pages); d2.onclick = function () { goPage(p2); };
          mid.appendChild(d2);
        })(q);
      }
    }
    w.appendChild(mid);
    w.appendChild(mk(1));
    return w;
  }
  function goPage(n) {
    var total = filtered().length, pages = Math.max(1, Math.ceil(total / PAGE));
    if (n < 1 || n > pages || n === st.page) return;
    var kids = Array.prototype.slice.call(listBox.children);
    kids.forEach(function (c, i) { if (c.classList.contains('sk-card')) { c.style.animationDelay = (i * 20) + 'ms'; c.classList.add('is-out'); } });
    setTimeout(function () {
      st.page = n;
      renderList(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 210);
  }

  function chip(label, on, fn, extra, count) {
    var b = el('button', 'sk-chip' + (extra ? ' ' + extra : '') + (on ? ' is-on' : ''), label); b.type = 'button';
    if (count != null) b.appendChild(el('span', 'sk-chip-count', ' ' + count));
    b.onclick = fn; return b;
  }
  function activeFilters() { return (st.plat !== 'all' ? 1 : 0) + (st.top ? 1 : 0) + (st.sort ? 1 : 0) + (st.price ? 1 : 0); }

  function openFilters(opener) {
    openSheet(t().filters, function (body) {
      var L = t();
      function draw() {
        body.textContent = '';
        body.appendChild(el('p', 'sk-label', L.sort));
        var rs0 = el('div', 'sk-wrapchips');
        L.sorts.forEach(function (name, i) { rs0.appendChild(chip(name, st.sort === i, function () { st.sort = i; st.page = 1; draw(); sync(); })); });
        body.appendChild(rs0);
        body.appendChild(el('p', 'sk-label', L.platform));
        var r = el('div', 'sk-wrapchips');
        [['all', L.both], ['claude', 'Claude'], ['codex', 'Codex']].forEach(function (p) { r.appendChild(chip(p[1], st.plat === p[0], function () { st.plat = p[0]; st.page = 1; draw(); sync(); })); });
        body.appendChild(r);
        var tb = chip(L.top, st.top, function () { st.top = !st.top; draw(); sync(); }, 'is-top'); tb.setAttribute('aria-pressed', st.top);
        var r2 = el('div', 'sk-wrapchips'); r2.appendChild(tb); body.appendChild(r2);
        var nPaid = D.skills.filter(function (x) { return x.price === 'paid-tool'; }).length;
        if (nPaid) {
          body.appendChild(el('p', 'sk-label', L.priceH));
          var rp = el('div', 'sk-wrapchips');
          rp.appendChild(chip(L.priceAny, !st.price, function () { st.price = false; st.page = 1; draw(); sync(); }));
          rp.appendChild(chip(L.pricePaid, st.price, function () { st.price = true; st.page = 1; draw(); sync(); }, '', nPaid));
          body.appendChild(rp); body.appendChild(el('p', 'sk-note', L.priceNote));
        }
        var ac = el('div', 'sk-actions');
        var ok = el('button', 'sk-btn is-primary', L.show(filtered().length)); ok.type = 'button'; ok.onclick = function () { closeSheet(); }; ac.appendChild(ok);
        var rs = el('button', 'sk-btn', L.reset); rs.type = 'button'; rs.onclick = function () { st.plat = 'all'; st.top = false; st.sort = 0; st.price = false; st.page = 1; draw(); sync(); }; ac.appendChild(rs);
        body.appendChild(ac);
      }
      function sync() { renderList(); var fb = root.querySelector('.ap-filter'); if (fb) { fb.classList.toggle('is-on', activeFilters() > 0); var bd = fb.querySelector('.ap-dot'); if (bd) bd.textContent = activeFilters() || ''; bd.hidden = !activeFilters(); } }
      draw();
    }, opener);
  }

  /* ---------- lists ---------- */
  function openListForm(list, addSkill) {
    var L = t();
    openSheet(list ? L.rename : L.newListTitle, function (body) {
      body.appendChild(el('p', 'sk-label', L.listName));
      var inp = el('input', 'sk-input'); inp.type = 'text'; inp.maxLength = 40; inp.value = list ? list.name : ''; inp.setAttribute('aria-label', L.listName); body.appendChild(inp);
      var ac = el('div', 'sk-actions');
      var ok = el('button', 'sk-btn is-primary', list ? L.save : L.create); ok.type = 'button';
      ok.onclick = function () {
        var name = inp.value.trim().slice(0, 40); if (!name) { inp.focus(); return; }
        var all = lists();
        if (list) { all.forEach(function (l) { if (l.id === list.id) l.name = name; }); setLists(all); }
        else { var id = 'l' + Date.now().toString(36); all.push({ id: id, name: name, items: addSkill ? [addSkill.n] : [] }); setLists(all); st.mine = id; }
        closeSheet(); if (st.tab === 'mine') render(false); else if (!list && addSkill) { /* stay */ }
      };
      ac.appendChild(ok); body.appendChild(ac);
      setTimeout(function () { inp.focus(); }, 320);
    });
  }
  function openListPicker(skill, opener) {
    var L = t();
    openSheet(L.addToList, function (body) {
      function draw() {
        body.textContent = '';
        body.appendChild(el('p', 'sk-pname', skill.name)).dir = 'ltr';
        var all = lists();
        if (!all.length) body.appendChild(el('p', 'sk-note', L.noLists));
        all.forEach(function (l) {
          var on = l.items.indexOf(skill.n) > -1;
          var b = el('button', 'sk-row' + (on ? ' is-on' : '')); b.type = 'button'; b.setAttribute('aria-pressed', on);
          b.appendChild(el('span', 'sk-check', on ? '✓' : '')); b.appendChild(el('span', 'sk-row-name', l.name)); b.appendChild(el('span', 'sk-row-n', L.listCount(l.items.length)));
          b.onclick = function () { buzz(); var a = lists(); a.forEach(function (x) { if (x.id === l.id) { var i = x.items.indexOf(skill.n); if (i > -1) x.items.splice(i, 1); else x.items.push(skill.n); } }); setLists(a); draw(); };
          body.appendChild(b);
        });
        var nb = el('button', 'sk-row is-new'); nb.type = 'button'; nb.appendChild(el('span', 'sk-check', '+')); nb.appendChild(el('span', 'sk-row-name', L.newList.replace('+ ', '')));
        nb.onclick = function () { openListForm(null, skill); };
        body.appendChild(nb);
      }
      draw();
    }, opener);
  }
  function shareText(name, items) {
    return name + '\n' + items.map(function (n) { var s = skillByN(n); return s ? s.name + ' - ' + s.url : ''; }).filter(Boolean).join('\n');
  }
  function mineView(page) {
    var L = t(), all = lists();
    var seg = el('div', 'sk-chips');
    seg.appendChild(chip(L.myFav + ' (' + favs().length + ')', st.mine === 'fav', function () { st.mine = 'fav'; render(false); }));
    all.forEach(function (l) { seg.appendChild(chip(l.name + ' (' + l.items.length + ')', st.mine === l.id, function () { st.mine = l.id; render(false); })); });
    seg.appendChild(chip(L.newList, false, function () { openListForm(null); }, 'is-top'));
    page.appendChild(seg);
    var items, name, cur = null;
    if (st.mine === 'fav') { items = favs(); name = L.myFav; }
    else { cur = listById(st.mine); if (!cur) { st.mine = 'fav'; items = favs(); name = L.myFav; } else { items = cur.items; name = cur.name; } }
    var head = el('div', 'sk-listhead'); head.appendChild(el('h2', 'sk-h2 is-flat', name)); head.appendChild(el('span', 'sk-count', L.listCount(items.length))); page.appendChild(head);
    var ac = el('div', 'sk-actions is-row');
    if (items.length) {
      var sh = el('button', 'sk-btn', L.share); sh.type = 'button';
      sh.onclick = function () { var txt = shareText(name, items); if (navigator.share) { navigator.share({ title: name, text: txt }).catch(function () {}); } else copy(txt, sh); };
      ac.appendChild(sh);
    }
    if (cur) {
      var rn = el('button', 'sk-btn', L.rename); rn.type = 'button'; rn.onclick = function () { openListForm(cur); }; ac.appendChild(rn);
      var dl = el('button', 'sk-btn is-danger', L.del); dl.type = 'button'; var armed = false;
      dl.onclick = function () { if (!armed) { armed = true; dl.textContent = L.delConfirm; setTimeout(function () { armed = false; dl.textContent = L.del; }, 3000); return; } setLists(lists().filter(function (x) { return x.id !== cur.id; })); st.mine = 'fav'; render(false); };
      ac.appendChild(dl);
    }
    if (ac.children.length) page.appendChild(ac);
    var box = el('div', 'sk-list');
    var shown = items.map(skillByN).filter(Boolean);
    if (shown.length) shown.forEach(function (x) { box.appendChild(card(x)); });
    else box.appendChild(el('p', 'sk-empty', cur ? L.emptyList : L.emptyFav));
    if (!all.length && st.mine === 'fav') box.appendChild(el('p', 'sk-note', L.noLists));
    page.appendChild(box);
  }

  /* ---------- prompts ---------- */
  function promptCard(p) {
    var L = t();
    var c = el('article', 'sk-card sk-prompt'); c.tabIndex = 0; c.setAttribute('role', 'button');
    function open() { openSheet(pick(p.title, p.titleEn), function (body) {
      var b = el('div', 'sk-badges'); b.appendChild(el('span', 'sk-badge is-both', pick(p.catAr, p.catEn))); b.appendChild(el('span', 'sk-badge', L.template)); body.appendChild(b);
      body.appendChild(el('p', 'sk-full sk-ptext', pick(p.text, p.textEn)));
      var ac = el('div', 'sk-actions'); var cb = el('button', 'sk-btn is-primary', L.copyPrompt); cb.type = 'button'; cb.onclick = function () { copy(pick(p.text, p.textEn), cb); }; ac.appendChild(cb); body.appendChild(ac);
    }, c); }
    c.onclick = open; c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    var h = el('div', 'sk-head'); h.appendChild(el('h3', 'sk-name is-wrap', pick(p.title, p.titleEn)));
    c.appendChild(h);
    var b = el('div', 'sk-badges'); b.appendChild(el('span', 'sk-badge is-both', pick(p.catAr, p.catEn))); b.appendChild(el('span', 'sk-badge', L.template)); c.appendChild(b);
    c.appendChild(el('p', 'sk-desc', pick(p.text, p.textEn)));
    var ac = el('div', 'sk-actions'); var cb = el('button', 'sk-btn', L.copyPrompt); cb.type = 'button'; cb.onclick = function (e) { e.stopPropagation(); buzz(); copy(pick(p.text, p.textEn), cb); }; ac.appendChild(cb); c.appendChild(ac);
    return c;
  }
  function emptyBlock(L, msg) {
    var box = el('div', 'sk-list');
    box.appendChild(el('p', 'sk-empty', msg));
    var rb = el('button', 'sk-btn', L.retry); rb.type = 'button';
    rb.onclick = function () { rb.disabled = true; load(false).then(function () { render(false); }, function () { rb.disabled = false; }); };
    box.appendChild(rb);
    return box;
  }
  function promptsView(page) {
    var L = t(), P = D.prompts || [], C = D.promptCats || [];
    var n = el('div', 'sk-notes'); n.appendChild(el('h2', 'sk-h2 is-flat', L.promptsH)); n.appendChild(el('p', null, L.promptsP)); page.appendChild(n);
    if (!P.length) { page.appendChild(emptyBlock(L, L.noPrompts)); return; }
    if (C.length) {
      var r = el('div', 'sk-chips');
      r.appendChild(chip(L.pAll, st.pcat === 'all', function () { st.pcat = 'all'; render(false); }));
      C.forEach(function (c) { r.appendChild(chip(pick(c.ar, c.en), st.pcat === c.id, function () { st.pcat = c.id; render(false); })); });
      page.appendChild(r);
    }
    var box = el('div', 'sk-list');
    P.filter(function (p) { return st.pcat === 'all' || p.cat === st.pcat; }).forEach(function (p) { box.appendChild(promptCard(p)); });
    page.appendChild(box);
  }
  function totdCard() {
    var T0 = D.toolOfDay, sk = T0 && skillByN(T0.n); if (!sk) return null;
    var c = el('button', 'sk-totd'); c.type = 'button';
    c.appendChild(el('span', 'sk-totd-lbl', t().totd + ' · ' + fmt(T0.date)));
    var nm = el('span', 'sk-totd-name', sk.name); nm.dir = 'ltr'; c.appendChild(nm);
    c.appendChild(el('span', 'sk-totd-note', pick(T0.note, T0.noteEn)));
    c.onclick = function () { openDetail(sk, c); };
    return c;
  }

  function firstName() { var A = D.author || {}; var n = pick(A.name, A.nameEn) || ''; return n.split(/\s+/)[0] || ''; }
  function hero() {
    var L = t(), S = D.skills || [], C = D.categories || [], fresh = S.filter(isNew).length;
    var T0 = D.toolOfDay, sk = T0 && skillByN(T0.n);
    if (!sk) return null;
    var design = window.DESIGN === 'b' ? 'b' : 'a';
    var h = el('section', 'hero hero-' + design);
    h.tabIndex = 0; h.setAttribute('role', 'button');
    if (sk) h.setAttribute('aria-label', L.totd + ': ' + sk.name);
    var open = function () { if (sk) openDetail(sk, h); };
    h.onclick = open;
    h.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    if (design === 'a') {
      var blobs = el('div', 'hero-blobs');
      blobs.appendChild(el('span', 'blob b1')); blobs.appendChild(el('span', 'blob b2')); blobs.appendChild(el('span', 'blob b3'));
      h.appendChild(blobs);
      var top = el('div', 'hero-top');
      top.appendChild(el('p', 'hero-greet', L.hi + L.comma + firstName()));
      top.appendChild(el('p', 'hero-date', dateStr()));
      h.appendChild(top);
      h.appendChild(el('p', 'hero-kicker', L.totd));
      var nm = el('h2', 'hero-title', sk ? sk.name : ''); nm.dir = 'ltr'; h.appendChild(nm);
      var glass = el('div', 'hero-glass');
      [[S.length, L.skill], [C.length, L.sections], [fresh, L.weekNew]].forEach(function (x) {
        var d = el('div', 'gstat'); d.appendChild(el('strong', null, x[0])); d.appendChild(el('span', null, x[1])); glass.appendChild(d);
      });
      h.appendChild(glass);
    } else {
      h.appendChild(el('p', 'hero-eyebrow', L.totd));
      var nm2 = el('h1', 'hero-big', sk ? sk.name : ''); nm2.dir = 'ltr'; h.appendChild(nm2);
      h.appendChild(el('div', 'hero-rule'));
      h.appendChild(el('p', 'hero-statline', S.length + ' ' + L.skill + ' · ' + C.length + ' ' + L.sections + ' · ' + L.updated + dateStr()));
    }
    return h;
  }

  function largeTitleText() {
    var order = ['all', 'prompts', 'news', 'mine', 'notes'];
    var i = order.indexOf(st.tab);
    return i < 0 ? t().title : t().titlesN[i];
  }
  function largeTitle() {
    var w = el('div', 'ap-large');
    w.appendChild(el('h1', 'ap-large-title', largeTitleText()));
    w.appendChild(el('p', 'ap-large-sub', t().updated + dateStr()));
    return w;
  }

  function briefCard() {
    var B = D.brief; if (!B) return null;
    var w = el('section', 'sk-author sk-brief');
    w.appendChild(el('p', 'sk-bio', pick(B.free, B.freeEn)));
    if (B.dua) { var d = el('p', 'sk-role', pick(B.dua, B.duaEn)); d.style.margin = '0'; w.appendChild(d); }
    return w;
  }

  function pfIcon(kind) {
    var P = {
      wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 8.6c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.7 1.6c.1.3 0 .5-.1.7l-.5.6c-.2.2-.2.3 0 .6.5.9 1.4 1.7 2.3 2.1.3.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .7-.4 1.6-1 1.9-.5.3-1.2.4-2 .1-1.6-.5-3.2-1.6-4.3-3-.7-1-1.1-2-1.1-2.8 0-.6.2-1.1.4-1.4z" fill="currentColor"/>',
      mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 7.5l8 5.5 8-5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      tel: '<path d="M7.5 3.5h3l1.4 3.6-2 1.4a11 11 0 0 0 5.6 5.6l1.4-2 3.6 1.4v3c0 1-.8 1.8-1.8 1.8A16.7 16.7 0 0 1 5.7 5.3c0-1 .8-1.8 1.8-1.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
      link: '<path d="M10.5 13.5a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.4-1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      dl: '<path d="M12 4v10m0 0l-3.5-3.5M12 14l3.5-3.5M5 17.5v1.5h14v-1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 24 24'); sv.setAttribute('aria-hidden', 'true');
    sv.innerHTML = P[kind] || P.link;
    return sv;
  }
  function pfRow(kind, label, value, href, isDownload) {
    var a = el('a', 'pf-row'); a.href = href;
    if (isDownload) a.setAttribute('download', '');
    else { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    var ic = el('span', 'pf-ico'); ic.appendChild(pfIcon(kind)); a.appendChild(ic);
    var tx = el('span', 'pf-txt');
    tx.appendChild(el('span', 'pf-lbl', label));
    var v = el('span', 'pf-val', value); v.dir = 'ltr'; tx.appendChild(v);
    a.appendChild(tx);
    a.appendChild(el('span', 'pf-chev', '\u203a'));
    return a;
  }
  function initials(A) {
    var n = (lang === 'en' ? (A.nameEn || A.name) : (A.name || A.nameEn)) || '';
    var parts = String(n).trim().split(/\s+/).filter(Boolean);
    var a = (parts[0] || '')[0] || '', b = (parts[1] || '')[0] || '';
    if (lang === 'en') return (a + b).toUpperCase();
    return (a + ' ' + b).trim();
  }
  function authorCard() {
    var A = D.author; if (!A) return null;
    var L = t(), w = el('section', 'sk-profile');
    var av = el('div', 'pf-avatar');
    if (A.photo) { var im = el('img', 'pf-photo'); im.src = A.photo; im.alt = ''; av.appendChild(im); }
    else av.appendChild(el('span', 'pf-initials', initials(A)));
    w.appendChild(av);
    w.appendChild(el('h2', 'pf-name', pick(A.name, A.nameEn)));
    w.appendChild(el('p', 'pf-role', pick(A.title, A.titleEn)));
    var loc = pick(A.location, A.locationEn);
    if (loc) w.appendChild(el('p', 'pf-loc', loc));

    var c1 = el('div', 'pf-card');
    if (A.whatsapp) c1.appendChild(pfRow('wa', L.waL, A.phone || ('+' + A.whatsapp), 'https://wa.me/' + String(A.whatsapp).replace(/[^\d]/g, '')));
    if (A.email) c1.appendChild(pfRow('mail', L.mailL, A.email, 'mailto:' + A.email));
    if (c1.children.length) w.appendChild(c1);

    var c2 = el('div', 'pf-card');
    (A.links || []).forEach(function (k) {
      c2.appendChild(pfRow('link', k.label, String(k.url).replace(/^https?:\/\//, '').replace(/\/$/, ''), k.url));
    });
    if (c2.children.length) w.appendChild(c2);

    if (A.cvFile) {
      var c3 = el('div', 'pf-card');
      c3.appendChild(pfRow('dl', pick(A.cvLabel, A.cvLabelEn) || L.cvH, L.cvSub, A.cvFile, true));
      w.appendChild(c3);
    }
    return w;
  }
  var NCAT = { design: ['تصميم', 'Design'], figma: ['Figma', 'Figma'], claude: ['Claude', 'Claude'], codex: ['Codex', 'Codex'] };
  function newsView(page) {
    var L = t(), N = (D.news || []).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    var n = el('div', 'sk-notes'); n.appendChild(el('h2', 'sk-h2 is-flat', L.newsH)); n.appendChild(el('p', null, L.newsP));
    if (D.newsMeta && D.newsMeta.updated) n.appendChild(el('p', 'sk-note', L.updated + fmt(D.newsMeta.updated)));
    page.appendChild(n);
    if (!N.length) { page.appendChild(emptyBlock(L, L.noNews)); return; }
    var cats = []; N.forEach(function (x) { if (cats.indexOf(x.cat) < 0) cats.push(x.cat); });
    var r = el('div', 'sk-chips');
    r.appendChild(chip(L.newsAll, st.ncat === 'all', function () { st.ncat = 'all'; render(false); }));
    cats.forEach(function (c) { var nm = NCAT[c] ? pick(NCAT[c][0], NCAT[c][1]) : c; r.appendChild(chip(nm, st.ncat === c, function () { st.ncat = c; render(false); })); });
    page.appendChild(r);
    var box = el('div', 'sk-list');
    var shown = N.filter(function (x) { return st.ncat === 'all' || x.cat === st.ncat; });
    if (!shown.length) box.appendChild(el('p', 'sk-empty', L.empty));
    shown.forEach(function (x) {
      var a = el('a', 'sk-card sk-news'); a.href = x.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      var h = el('div', 'sk-head');
      h.appendChild(el('span', 'sk-badge is-new', fmt(x.date)));
      var src = el('span', 'sk-badge', x.source); src.dir = 'ltr'; h.appendChild(src);
      a.appendChild(h);
      a.appendChild(el('h3', 'sk-news-title', pick(x.titleAr, x.title)));
      a.appendChild(el('p', 'sk-desc is-full', pick(x.summaryAr, x.summary)));
      a.appendChild(el('span', 'sk-link', t().openSrc + ' ↗'));
      box.appendChild(a);
    });
    page.appendChild(box);
  }

  function notes() {
    var w = el('div', 'sk-notes');
    w.appendChild(el('h2', 'sk-h2', t().daily));
    w.appendChild(el('p', null, t().dailyP));
    var STEPS = D.installSteps || [];
    if (!STEPS.length) return w;
    w.appendChild(el('h2', 'sk-h2', t().installH));
    var ol = el('ol', 'sk-steps');
    STEPS.forEach(function (x) {
      var li = el('li'); li.appendChild(el('span', 'sk-step-title', pick(x.title, x.titleEn))); var c = el('code', null, pick(x.cmd, x.cmdEn)); c.dir = 'ltr'; li.appendChild(c);
      var nt = pick(x.note, x.noteEn); if (nt) li.appendChild(el('span', 'sk-step-note', nt)); ol.appendChild(li);
    });
    w.appendChild(ol);
    [[t().cavH, D.caveats || []], [t().resH, D.researchNote || []]].forEach(function (g) {
      if (!g[1] || !g[1].length) return;
      w.appendChild(el('h2', 'sk-h2', g[0])); var ul = el('ul', 'sk-bullets'); g[1].forEach(function (x) { ul.appendChild(el('li', null, pick(x.ar, x.en))); }); w.appendChild(ul);
    });
    return w;
  }

  function renderTabs() {
    var f = favs(), L = t();
    tabsEl.textContent = '';
    tabsEl.setAttribute('aria-label', L.navLabel);
    ['all', 'prompts', 'news', 'mine', 'notes'].forEach(function (id, i) {
      var b = el('button', st.tab === id ? 'ap-tab is-on' : 'ap-tab'); b.type = 'button'; b.setAttribute('aria-pressed', st.tab === id);
      var ic = el('span', 'ap-ico'); ic.innerHTML = ICONS[id]; b.appendChild(ic);
      b.appendChild(el('span', 'ap-lbl', L.tabsN[i]));
      if (id === 'new') { var n = D.skills.filter(isNew).length; if (n) b.appendChild(el('span', 'ap-badge', n)); }
      b.onclick = function () { if (st.tab !== id) { var order = ['all', 'prompts', 'news', 'mine', 'notes']; st.dir = order.indexOf(id) > order.indexOf(st.tab) ? 1 : -1; st.tab = id; st.page = 1; render(true); window.scrollTo(0, 0); } else window.scrollTo({ top: 0, behavior: 'smooth' }); };
      tabsEl.appendChild(b);
    });
  }

  function render(animate) {
    var L = t(), S = D.skills, C = D.categories;
    var fresh = S.filter(isNew);
    var page = el('div', 'ap-page' + (animate ? (st.dir < 0 ? ' slide-back' : ' slide-fwd') : ''));
    renderTabs();
    page.appendChild(largeTitle());
    if (st.tab === 'notes') { var ac0 = authorCard(); if (ac0) page.appendChild(ac0); var bc0 = briefCard(); if (bc0) page.appendChild(bc0); page.appendChild(notes()); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'prompts') { promptsView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'news') { newsView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'mine') { mineView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'new') {
      var nw = el('div', 'sk-notes'); nw.appendChild(el('h2', 'sk-h2', L.newH));
      nw.appendChild(el('p', null, fresh.length ? L.newYes(dateStr()) : L.newNo(dateStr())));
      page.appendChild(nw);
      if (fresh.length) { var nl = el('div', 'sk-list'); fresh.forEach(function (s) { nl.appendChild(card(s)); }); page.appendChild(nl); }
      root.textContent = ''; root.appendChild(page); return;
    }
    if (st.tab === 'all') { var hp = hero(); if (hp) page.appendChild(hp); var ip = installPill(); if (ip) page.appendChild(ip); }
    var bar = el('div', 'ap-sticky');
    var line = el('div', 'ap-searchline');
    var sw = el('div', 'sk-search'); var inp = el('input'); inp.type = 'search'; inp.value = st.q; inp.placeholder = L.searchPh; inp.setAttribute('aria-label', L.searchLabel); inp.enterKeyHint = 'search';
    var clr = el('button', 'sk-clear', '×'); clr.type = 'button'; clr.setAttribute('aria-label', L.clear); clr.hidden = !st.q;
    clr.onclick = function () { st.q = ''; st.page = 1; inp.value = ''; clr.hidden = true; renderList(); inp.focus(); };
    inp.oninput = function () { st.q = inp.value; st.page = 1; clr.hidden = !st.q; renderList(); };
    sw.appendChild(inp); sw.appendChild(clr); line.appendChild(sw);
    var fb = el('button', 'ap-filter' + (activeFilters() ? ' is-on' : '')); fb.type = 'button'; fb.setAttribute('aria-label', L.filters);
    var fi = el('span', 'ap-ico'); fi.innerHTML = ICONS.filter; fb.appendChild(fi);
    var dot = el('span', 'ap-dot', activeFilters() || ''); dot.hidden = !activeFilters(); fb.appendChild(dot);
    fb.onclick = function () { openFilters(fb); };
    line.appendChild(fb); bar.appendChild(line);
    var counts = {}; S.forEach(function (s) { counts[s.cat] = (counts[s.cat] || 0) + 1; });
    var r1 = el('div', 'sk-chips'); r1.setAttribute('role', 'group'); r1.setAttribute('aria-label', L.byCat);
    r1.appendChild(chip(L.all, st.cat === 'all', function () { st.cat = 'all'; st.page = 1; render(false); }));
    r1.appendChild(chip(L.newChip, st.cat === '__new', function () { st.cat = '__new'; st.page = 1; render(false); }, 'is-top', S.filter(isNew).length));
    C.forEach(function (c) { r1.appendChild(chip(catName(c), st.cat === c.id, function () { st.cat = c.id; st.page = 1; render(false); }, '', counts[c.id] || 0)); });
    bar.appendChild(r1); page.appendChild(bar);
    countEl = el('p', 'sk-count'); page.appendChild(countEl);
    listBox = el('div', 'sk-list'); page.appendChild(listBox);
    var keep = root.querySelector('.sk-chips'); var sx = keep ? keep.scrollLeft : 0;
    root.textContent = ''; root.appendChild(page);
    r1.scrollLeft = sx;
    var on = r1.querySelector('.is-on');
    if (on && on.scrollIntoView) {
      var ob = on.getBoundingClientRect(), cb = r1.getBoundingClientRect();
      if (ob.left < cb.left || ob.right > cb.right) { try { on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
    }
    renderList();
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = t().title;
    document.getElementById('ttl').textContent = t().title;
    var lt = document.querySelector('.ap-large-title'); if (lt) lt.textContent = largeTitleText();
    var ls = document.querySelector('.ap-large-sub'); if (ls) ls.textContent = t().updated + dateStr();
    var ib0 = document.getElementById('install'); if (ib0) ib0.textContent = t().install;
    document.getElementById('ios').textContent = t().ios;
    var lb = document.getElementById('lang'); lb.textContent = t().langBtn; lb.setAttribute('aria-label', t().langLbl);
    if (typeof applyTheme === 'function') applyTheme();
    if (D) {
      var factEl = document.getElementById('fact'); if (factEl) factEl.textContent = t().updated + dateStr();
      var ft = document.getElementById('foot'); ft.textContent = '';
      if (D.brief) { var bl = el('span', 'sk-footline', pick(D.brief.foot, D.brief.footEn)); ft.appendChild(bl); ft.appendChild(document.createElement('br')); }
      ft.appendChild(document.createTextNode(t().foot(dateStr())));
    }
    if (D) syncBell();
  }

  var THKEY = 'skills.theme.v1';
  var tbtn = document.getElementById('theme');
  function curTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function applyTheme() {
    var d = curTheme();
    tbtn.textContent = d === 'dark' ? '☀' : '☾';
    tbtn.setAttribute('aria-label', d === 'dark' ? t().themeLight : t().themeDark);
  }
  tbtn.onclick = function () {
    var n = curTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', n);
    try { localStorage.setItem(THKEY, n); } catch (e) {}
    applyTheme();
  };
  applyTheme();

  var lbtn = document.getElementById('lang');
  lbtn.onclick = function () { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem(LKEY, lang); } catch (e) {} closeSheet(); applyLang(); if (D) render(false); };
  applyLang();

  function load(first) {
    return fetch('data.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      if (!first && D && JSON.stringify(d.meta) === JSON.stringify(D.meta) && d.skills.length === D.skills.length) return;
      D = d; applyLang(); syncBell(); if (!sheet) render(false);
    });
  }
  load(true).then(function () { setTimeout(boot, 420); }).catch(function () { root.textContent = t().fail; });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && D) load(false).catch(function () {}); });

  /* ---------- new-content banner, bell, local notifications ---------- */
  var BELL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3.2.7 4.7 1.6 5.7.4.5 0 1.3-.6 1.3H5.5c-.7 0-1-.8-.6-1.3.9-1 1.6-2.5 1.6-5.7z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M10 19a2.2 2.2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var NT = {
    ar: {
      bell: 'الجديد', sheet: 'الجديد عندك', secSkills: 'سكيلات جديدة', secNews: 'أخبار جديدة', secTotd: 'سكيل النهاردة',
      banner: function (s, n) { return s + ' سكيل جديد و' + n + ' أخبار النهاردة'; },
      noNew: 'مفيش جديد من آخر مرة فتحت التطبيق.',
    },
    en: {
      bell: "What's new", sheet: "What's new for you", secSkills: 'New skills', secNews: 'New news', secTotd: 'Skill of the day',
      banner: function (s, n) { return s + ' new skills and ' + n + ' news today'; },
      noNew: 'Nothing new since you last opened the app.',
    }
  };
  function nt() { return NT[lang] || NT.ar; }
  var BKEY = 'skills.banner.v1', SKEY = 'skills.seen.v1';
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ver() { return (D && D.meta && D.meta.lastUpdated) || ''; }
  function freshSkills() { return D ? D.skills.filter(isNew) : []; }
  function freshNews() {
    if (!D) return [];
    return (D.news || []).filter(function (x) { var d = days(x.date); return d >= 0 && d <= 7; });
  }
  function freshCount() { return freshSkills().length + freshNews().length; }
  function unseenCount() { var n = freshCount(); return (n && lsGet(SKEY) !== ver()) ? n : 0; }
  var bellEl = document.getElementById('bell'), bellBadge = document.getElementById('bellBadge');
  function syncBell() {
    var n = unseenCount();
    if (bellBadge) { bellBadge.textContent = n > 99 ? '99+' : String(n); bellBadge.hidden = !n; }
    if (bellEl) {
      bellEl.setAttribute('aria-label', nt().bell + (n ? ' (' + n + ')' : ''));
      bellEl.classList.toggle('has-new', !!n);
    }
  }

  function bannerText() {
    var s = freshSkills().length, n = freshNews().length;
    if (s && n) return nt().banner(s, n);
    if (s) return nt().bannerSkills(s);
    if (n) return nt().bannerNews(n);
    return '';
  }

  var bannerEl = null, bannerTimer = null, slotEl = document.getElementById('noticeSlot');
  function showBanner() {
    if (!freshCount() || lsGet(BKEY) === ver() || bannerEl) return;
    var b = el('div', 'notice');
    var ic = el('span', 'notice-ico'); ic.innerHTML = BELL_SVG; b.appendChild(ic);
    b.appendChild(el('p', 'notice-tx', bannerText()));
    var xb = el('button', 'notice-x', '×'); xb.type = 'button';
    xb.setAttribute('aria-label', t().close);
    xb.onclick = function (e) { e.stopPropagation(); hideBanner(true); };
    b.appendChild(xb);
    b.setAttribute('role', 'status');
    if (!slotEl) return;
    slotEl.appendChild(b); bannerEl = b; lsSet(BKEY, ver());
    var bcs = getComputedStyle(b);
    slotEl.style.height = (b.offsetHeight + parseFloat(bcs.marginTop) + parseFloat(bcs.marginBottom)) + 'px';
    requestAnimationFrame(function () { b.classList.add('is-in'); });
    bannerTimer = setTimeout(function () { hideBanner(true); }, 6000);
    b.onclick = function () { hideBanner(true); goNew(); };
    var y0 = null, dy = 0;
    b.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; dy = 0; b.style.transition = 'none'; }, { passive: true });
    b.addEventListener('touchmove', function (e) {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy < 0) b.style.transform = 'translateY(' + dy + 'px)';
    }, { passive: true });
    b.addEventListener('touchend', function () {
      if (y0 == null) return; y0 = null; b.style.transition = '';
      if (dy < -30) hideBanner(true); else b.style.transform = '';
    });
  }
  function hideBanner(mark) {
    if (!bannerEl) return;
    var b = bannerEl; bannerEl = null;
    if (bannerTimer) { clearTimeout(bannerTimer); bannerTimer = null; }
    if (mark) lsSet(BKEY, ver());
    b.classList.remove('is-in');
    if (slotEl) slotEl.style.height = '0px';
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 440);
  }

  function goNew() {
    if (freshSkills().length) { st.tab = 'all'; st.cat = '__new'; st.q = ''; st.page = 1; }
    else { st.tab = 'news'; st.ncat = 'all'; }
    st.dir = 1; render(false); window.scrollTo(0, 0);
  }

  function newRow(title, iso, onTap, ltr) {
    var r = el('button', 'nt-row'); r.type = 'button';
    r.appendChild(el('span', 'nt-date', fmt(iso)));
    var nm = el('span', 'nt-name', title); if (ltr) nm.dir = 'ltr';
    r.appendChild(nm);
    r.appendChild(el('span', 'nt-go', '›'));
    r.onclick = onTap;
    return r;
  }

  function openNewSheet(opener) {
    var sk = freshSkills(), nw = freshNews(), T0 = D.toolOfDay, tds = T0 && skillByN(T0.n);
    openSheet(nt().sheet, function (body) {
      if (!sk.length && !nw.length) body.appendChild(el('p', 'sk-empty', nt().noNew));
      if (sk.length) {
        body.appendChild(el('h3', 'nt-h', nt().secSkills));
        var w1 = el('div', 'nt-list');
        sk.forEach(function (s) {
          w1.appendChild(newRow(s.name, s.added, function () { openDetail(s, null); }, true));
        });
        body.appendChild(w1);
      }
      if (nw.length) {
        body.appendChild(el('h3', 'nt-h', nt().secNews));
        var w2 = el('div', 'nt-list');
        nw.forEach(function (x) {
          w2.appendChild(newRow(pick(x.titleAr, x.title), x.date, function () {
            window.open(x.url, '_blank', 'noopener');
          }, false));
        });
        body.appendChild(w2);
      }
      if (tds) {
        body.appendChild(el('h3', 'nt-h', nt().secTotd));
        var w3 = el('div', 'nt-list');
        w3.appendChild(newRow(tds.name, T0.date, function () { openDetail(tds, null); }, true));
        body.appendChild(w3);
      }
    }, opener);
    lsSet(SKEY, ver()); syncBell();
  }

  if (bellEl) bellEl.onclick = function () { openNewSheet(bellEl); };

  function boot() {
    syncBell();
    setTimeout(showBanner, 520);
  }

  /* ---------- install ---------- */
  var deferred = null;
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var cores = navigator.hardwareConcurrency || 8, mem = navigator.deviceMemory;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || cores <= 3 || (mem && mem <= 2)) document.documentElement.classList.add('is-lite');
  document.addEventListener('visibilitychange', function () { document.documentElement.classList.toggle('is-away', document.hidden); });
  function installPill() {
    if (standalone) return null;
    var b = el('button', 'ap-install-pill'); b.type = 'button';
    var ic = el('span', 'ap-install-ico');
    ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10m0 0l-3.5-3.5M12 14l3.5-3.5M5 17.5v1.5h14v-1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b.appendChild(ic); b.appendChild(el('span', 'ap-install-tx', t().install));
    b.onclick = function () {
      if (deferred) {
        try {
          var pr = deferred.prompt();
          if (pr && pr.catch) pr.catch(function () {});
          deferred.userChoice.then(function () { deferred = null; b.hidden = true; }, function () { deferred = null; });
        } catch (e) { deferred = null; }
      }
      if (!deferred) { var ios = document.getElementById('ios'); if (ios) ios.hidden = !ios.hidden; }
    };
    return b;
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', function () { standalone = true; var p = document.querySelector('.ap-install-pill'); if (p) p.hidden = true; });
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) document.getElementById('ios').hidden = false;
  var barEl = document.querySelector('.ap-bar');
  function onScroll() { if (barEl) barEl.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- build + shell update ---- */
  var BUILD = 'v16';
  try { document.documentElement.setAttribute('data-build', BUILD); } catch (e) {}
  if (location.protocol === 'file:') {
    // opened as a local file: fetch()/service worker cannot run, say so plainly
    var msg = lang === 'en'
      ? 'This app has to be opened from a link (a host), not from a file on the device. Upload the files to GitHub Pages, then open that link.'
      : 'التطبيق لازم يتفتح من لينك (استضافة زي GitHub Pages)، مش من ملف على الجهاز. ارفع الملفات على GitHub Pages وافتح اللينك.';
    root.textContent = '';
    var fm = document.createElement('p'); fm.className = 'sk-empty'; fm.textContent = msg; root.appendChild(fm);
  }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () {});
      }).catch(function () {});
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (reloaded) return;
        reloaded = true;
        try { if (sessionStorage.getItem('skills.reloaded') !== BUILD) { sessionStorage.setItem('skills.reloaded', BUILD); location.reload(); } } catch (e) {}
      });
    });
  }
})();
