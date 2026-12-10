(function () {
  'use strict';
  var KEY = 'skills.favs.v1';
  var LKEY = 'skills.lang.v1';
  var D = null;
  var lang = 'ar';
  try { if (localStorage.getItem(LKEY) === 'en') lang = 'en'; } catch (e) {}
  var st = { tab: 'all', q: '', cat: 'all', plat: 'all', top: false, sort: 0, price: false, pcat: 'all', mine: 'fav', ncat: 'all', dir: 0, page: 1, tprice: 'all', tfield: 'all', back: 'all', kind: 'all', domain: 'all', res: 'skills' };
  var PAGE = 12;
  var LISTS = 'skills.lists.v1';
  var T = {
    ar: { title: 'كل السكيلات', updated: 'آخر تحديث ', intro: function (n, c) { return n + ' سكيل وأداة لـ Claude و Codex، في ' + c + ' أقسام. بتتحدث كل يوم.'; }, foot: function (d) { return 'الوصف مكتوب من كلام كل ريبو، ومفيش سكيل اتثبت أو اتجرب. الأرقام والتواريخ من فحص ' + d + '.'; }, install: 'ثبّت التطبيق', ios: 'على الآيفون: دوس زر المشاركة في سفاري، وبعدين «إضافة إلى الشاشة الرئيسية».', loading: 'بيحمّل...', fail: 'مقدرتش أحمّل البيانات. اتأكد من النت وجرّب تاني.', skill: 'سكيل', sections: 'أقسام', weekNew: 'جديد الأسبوع', heroNote: function (d) { return 'البيانات متفحصة يوم ' + d + '. الوصف من كلام كل ريبو، ومفيش سكيل اتجرب هنا.'; }, navLabel: 'أقسام التطبيق', tabs: ['القائمة', 'جديد', 'المفضلة', 'ملاحظات'], searchPh: 'دوّر باسم السكيل', searchLabel: 'بحث في السكيلات', clear: 'امسح البحث', all: 'الكل', both: 'المنصتين', top: '★ أفضل اختيار بس', byCat: 'تصفية بالقسم', byPlat: 'تصفية بالمنصة', showing: function (a, b) { return 'بيبان ' + a + ' من ' + b; }, emptyFav: 'مفيش سكيلات في المفضلة لسه. دوس ☆ على أي سكيل يتحفظ هنا.', empty: 'مفيش نتيجة للبحث ده. جرّب كلمة تانية أو شيل الفلاتر.', newH: 'جديد النهاردة', newYes: function (d) { return 'السكيلات دي اتضافت في آخر 7 أيام (آخر تحديث ' + d + ').'; }, newNo: function (d) { return 'مفيش جديد في آخر 7 أيام. آخر تحديث للبيانات ' + d + '.'; }, favOn: 'شيل من المفضلة: ', favOff: 'ضيف للمفضلة: ', bestPick: 'أفضل اختيار', archived: 'ريبو مؤرشف', paid: 'الأداة مدفوعة', isNew: 'جديد', more: 'اقرأ أكتر', less: 'أقل', installLbl: 'التثبيت:', updLbl: 'آخر تحديث ', notRepo: 'مفيش تاريخ تحديث', open: 'افتح اللينك', copy: 'انسخ اللينك', copied: 'اتنسخ ✓', daily: 'إزاي بيتحدث كل يوم', dailyP: 'الداتا بتتحدث أوتوماتيك كل يوم (GitHub Action) وبتتسجل في History. التطبيق بيجيب أحدث نسخة من data.json أول ما تفتحه وإنت أونلاين.', installH: 'التثبيت: 3 أوامر بتغطي أغلب اللي فوق', cavH: 'حاجات لازم تعرفها قبل ما تعتمد على أي سكيل', resH: 'إزاي اتعمل البحث', langBtn: 'EN', themeDark: 'الوضع الليلي', themeLight: 'الوضع النهاري', hi: 'أهلاً', comma: '، ', tabsN: ['المكتبة', 'برومبتات', 'الأخبار', 'المفضلة', 'المزيد'], newsH: 'أخبار AI', newsP: 'آخر أخبار AI في التصميم والكود، ومعاها Claude و Codex و Figma. كل خبر بلينك مصدره الأصلي.', newsAll: 'الكل', openSrc: 'افتح المصدر', newChip: 'جديد الأسبوع', whatsapp: 'واتساب', aboutH: 'About', byline: 'الموقع ده من تصميم وبرمجة', contact: 'تواصل', call: 'اتصل', emailLbl: 'إيميل', sort: 'الترتيب', sorts: ['الافتراضي', 'النجوم', 'آخر تحديث', 'الاسم'], priceH: 'السعر', priceAny: 'الكل', pricePaid: 'أداة مدفوعة وراها', priceNote: 'متعلّم بس لما اتأكدنا منه. اللي مش متعلّم مش معناه مجاني.', myFav: 'المفضلة', newList: '+ قايمة', listName: 'اسم القايمة', create: 'اعمل القايمة', rename: 'غيّر الاسم', save: 'احفظ', del: 'امسح القايمة', delConfirm: 'اضغط تاني للتأكيد', addToList: 'ضيف لقايمة', emptyList: 'القايمة فاضية. افتح أي سكيل وضيفه من «ضيف لقايمة».', share: 'شارك القايمة', shared: 'اتنسخت القايمة', noLists: 'اعمل قايمة وضيف فيها السكيلات اللي تهمك.', inList: 'في القايمة', listCount: function (n) { return arCount(n, 'سكيل واحد', 'سكيلين', 'سكيلات', 'سكيل'); }, promptsH: 'مكتبة البرومبتات', promptsP: 'قوالب كتبناها احنا، مش مجربة على موديل معين. غيّر اللي بين الأقواس [ ] بمعلوماتك.', template: 'قالب', kindImage: 'صورة', kindMotion: 'موشن', producesLbl: 'بينتج: ', srcLbl: 'المصدر', copyPrompt: 'انسخ البرومبت', totd: 'سكيل النهاردة', pAll: 'الكل',  filters: 'الفلاتر', done: 'تمام', reset: 'مسح الفلاتر', close: 'قفل', details: 'التفاصيل', platform: 'المنصة', show: function (n) { return 'اعرض ' + arCount(n, 'نتيجة واحدة', 'نتيجتين', 'نتائج', 'نتيجة'); }, langLbl: 'Switch to English', titlesN: ['مكتبة السكيلات', 'برومبتات جاهزة', 'أخبار AI', 'المفضلة', 'المزيد'], noPrompts: 'مفيش برومبتات في ملف البيانات لسه.', noNews: 'مفيش أخبار في ملف البيانات لسه.', retry: 'جرّب تاني', newListTitle: 'قايمة جديدة', bannerSkills: function (s) { return arCount(s, 'سكيل جديد النهاردة', 'سكيلين جداد النهاردة', 'سكيلات جداد النهاردة', 'سكيل جديد النهاردة'); }, bannerNews: function (n) { return arCount(n, 'خبر جديد النهاردة', 'خبرين جداد النهاردة', 'أخبار جديدة النهاردة', 'خبر جديد النهاردة'); }, prev: 'السابق', next: 'التالي', of: ' من ', contactH: 'تواصل', linksH: 'لينكات', waL: 'واتساب', mailL: 'إيميل', telL: 'موبايل', cvSub: 'ملف PDF', openApp: 'افتح', moreH: 'المزيد', toolsH: 'الأدوات', modelsH: 'الموديلات المحلية', settingsH: 'الإعدادات', aboutTitle: 'عن التطبيق', backLbl: 'رجوع', toolsP: 'برامج AI بالسعر والمجال، وكل لينك مفتوح ومتفحص.', modelsP: 'موديلات تشغلها محليًا (LM Studio/llama.cpp) بالحجم والرام اللي محتاجها.', settingsP: 'المظهر واللغة', priceLbl: 'السعر', fieldLbl: 'المجال', allF: 'الكل', pFree: 'مجاني', pFreemium: 'مجاني ومدفوع', pPaid: 'مدفوع', pTrial: 'تجربة', openTool: 'افتح الموقع', verifLbl: 'اتفحص', themeRow: 'الوضع الليلي', themeLbl: 'المظهر', langRow: 'اللغة', toolsEmpty: 'مفيش أدوات في ملف البيانات لسه.', modelsEmpty: 'مفيش موديلات في ملف البيانات لسه.', boardH: 'تحديثات الموديلات', boardNone: 'مفيش تحديث جديد النهارده.', boardP: 'سجل بيتكبر كل يوم: إصدار جديد أو رقم بنشمارك أو تغيير سعر، بتاريخه ولينك مصدره.', kRelease: 'إصدار', kChecked: 'اتفحص', noField: 'مفيش نتيجة للفلتر ده.', specLbl: 'الحجم', ramLbl: 'الرام', ctxLbl: 'السياق', benchLbl: 'البنشمارك', makerLbl: 'المطور', licLbl: 'الترخيص', browseH: 'اتصفح حسب مجال الشغل في AI', toolsAll: 'كل الأدوات', kindH:'النوع', kinds:{all:'الكل', skill:'سكيلات', workflow:'وورك فلو', agent:'وكلاء'}, domainH:'مجال الشغل', resH2:'الموارد', resources:{skills:'سكيلات',workflows:'وورك فلو',tools:'أدوات',agents:'وكلاء',local:'موديلات محلية',prompts:'برومبتات'}, historyH:'سجل التحديثات', historyP:'كل تحديث يومي بيتسجل هنا بتاريخ وعدد العناصر.', historyEmpty:'مفيش سجل تحديثات لسه.', srcOpen: 'افتح المصدر', months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] },
    en: { title: 'All the Skills', updated: 'Last updated ', intro: function (n, c) { return n + ' skills and tools for Claude and Codex, in ' + c + ' sections. Updated daily.'; }, foot: function (d) { return 'Each description is written from its repo\'s own README. None was installed or tried here. Numbers and dates are from the check on ' + d + '.'; }, install: 'Install the app', ios: 'On iPhone: tap the Share button in Safari, then "Add to Home Screen".', loading: 'Loading...', fail: 'Could not load the data. Check your connection and try again.', skill: 'skills', sections: 'sections', weekNew: 'new this week', heroNote: function (d) { return 'Data checked on ' + d + '. Descriptions come from each repo, and no skill was tried here.'; }, navLabel: 'App sections', tabs: ['List', 'New', 'Favourites', 'Notes'], searchPh: 'Search skills', searchLabel: 'Search skills', clear: 'Clear search', all: 'All', both: 'Both', top: '★ Top picks only', byCat: 'Filter by section', byPlat: 'Filter by platform', showing: function (a, b) { return 'Showing ' + a + ' of ' + b; }, emptyFav: 'No favourites yet. Tap ☆ on any skill to save it here.', empty: 'No results. Try another word or clear the filters.', newH: 'New today', newYes: function (d) { return 'These skills were added in the last 7 days (last update ' + d + ').'; }, newNo: function (d) { return 'Nothing new in the last 7 days. Data last updated ' + d + '.'; }, favOn: 'Remove from favourites: ', favOff: 'Add to favourites: ', bestPick: 'Top pick', archived: 'Archived repo', paid: 'Tool is paid', isNew: 'New', more: 'Read more', less: 'Less', installLbl: 'Install:', updLbl: 'Last updated ', notRepo: 'No update date', open: 'Open link', copy: 'Copy link', copied: 'Copied ✓', daily: 'How it updates every day', dailyP: 'Data updates automatically every day (GitHub Action) and is recorded in History. The app fetches the latest data.json whenever you open it online.', installH: 'Install: 3 commands cover most of the list', cavH: 'Things to know before you rely on any skill', resH: 'How the search was done', langBtn: 'ع', themeDark: 'Dark mode', themeLight: 'Light mode', hi: 'Hi', comma: ', ', tabsN: ['Library', 'Prompts', 'News', 'Saved', 'More'], newsH: 'AI News', newsP: 'Recent AI news in design, coding, Claude, Codex and Figma. Every item links to its original source.', newsAll: 'All', openSrc: 'Open source', newChip: 'New this week', whatsapp: 'WhatsApp', aboutH: 'عنّي', byline: 'الموقع ده من تصميم وبرمجة', contact: 'تواصل', call: 'اتصل', emailLbl: 'إيميل', sort: 'Sort', sorts: ['Default', 'Stars', 'Recently updated', 'Name'], priceH: 'Price', priceAny: 'All', pricePaid: 'Paid tool behind it', priceNote: 'Marked only where verified. Unmarked does not mean free.', myFav: 'Favourites', newList: '+ List', listName: 'List name', create: 'Create list', rename: 'Rename', save: 'Save', del: 'Delete list', delConfirm: 'Tap again to confirm', addToList: 'Add to list', emptyList: 'This list is empty. Open any skill and add it with "Add to list".', share: 'Share list', shared: 'List copied', noLists: 'Create a list and add the skills you care about.', inList: 'In list', listCount: function (n) { return n + (n === 1 ? ' skill' : ' skills'); }, promptsH: 'Prompt library', promptsP: 'Templates we wrote, not tested on a specific model. Replace what is in [brackets] with your details.', template: 'Template', kindImage: 'Image', kindMotion: 'Motion', producesLbl: 'Produces: ', srcLbl: 'Source', copyPrompt: 'Copy prompt', totd: 'Skill of the day', pAll: 'All',  filters: 'Filters', done: 'Done', reset: 'Clear filters', close: 'Close', details: 'Details', platform: 'Platform', show: function (n) { return 'Show ' + n + ' results'; }, langLbl: 'التبديل للعربي', titlesN: ['Skills Library', 'Prompt Library', 'AI News', 'Saved', 'More'], noPrompts: 'No prompts in the data file.', noNews: 'No news in the data file.', retry: 'Try again', newListTitle: 'New list', bannerSkills: function (s) { return s + ' new skills today'; }, bannerNews: function (n) { return n + ' news today'; }, prev: 'Previous', next: 'Next', of: ' of ', contactH: 'Contact', linksH: 'Links', waL: 'WhatsApp', mailL: 'Email', telL: 'Phone', cvSub: 'PDF file', openApp: 'Open', moreH: 'More', toolsH: 'Tools', modelsH: 'Local LLMs', settingsH: 'Settings', aboutTitle: 'About this app', backLbl: 'Back', toolsP: 'AI software by price and field. Every link opened and checked.', modelsP: 'Models to run locally (LM Studio/llama.cpp), with the size and RAM each needs.', settingsP: 'Appearance and language.', priceLbl: 'Price', fieldLbl: 'Field', allF: 'All', pFree: 'Free', pFreemium: 'Free and paid', pPaid: 'Paid', pTrial: 'Trial', openTool: 'Open site', verifLbl: 'Checked', themeRow: 'Dark mode', themeLbl: 'Appearance', langRow: 'Language', toolsEmpty: 'No tools in the data file.', modelsEmpty: 'No models in the data file.', boardH: 'Model updates', boardNone: 'Nothing new today.', boardP: 'A log that grows every day: a new release, a benchmark figure or a price change, with its date and source.', kRelease: 'Release', kChecked: 'Checked', noField: 'Nothing matches this filter.', specLbl: 'Size', ramLbl: 'RAM', ctxLbl: 'Context', benchLbl: 'Benchmarks', makerLbl: 'Maker', licLbl: 'Licence', browseH: 'Browse by AI work domain', toolsAll: 'All tools', kindH:'Type', kinds:{all:'All', skill:'Skills', workflow:'Workflows', agent:'Agents'}, domainH:'Work domain', resH2:'Resources', resources:{skills:'Skills',workflows:'Workflows',tools:'Tools',agents:'Agents',local:'Local LLMs',prompts:'Prompts'}, historyH:'Update history', historyP:'Every daily update is recorded here with date and counts.', historyEmpty:'No update history yet.', srcOpen: 'Open source', months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }
  };
  function t() { return T[lang]; }
  function pick(ar, en) { return lang === 'en' && en ? en : ar; }
  function loc(ar, en) { return lang === 'ar' ? ar : (en || ar); }
  function arNoun(n, one, two, few, many) { return arCount(n, one, two, few, many).replace(/^\d+\s*/, ''); }
  function arCount(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return n + ' ' + few;
    return n + ' ' + many;
  }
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
    filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.9" fill="currentColor"/><circle cx="12" cy="12" r="1.9" fill="currentColor"/><circle cx="18.5" cy="12" r="1.9" fill="currentColor"/></svg>',
    tools: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h7v7H4zM13 4h7v7h-7zM13 13h7v7h-7zM4 16h7v4H4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    models: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>'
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
  function sheetOrigin(op) {
    if (!op || !op.getBoundingClientRect) return null;
    var r = op.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    return { x: r.left, y: r.top, s: Math.max(0.08, Math.min(1, r.width / window.innerWidth)) };
  }
  function getFocusables(root) {
    return Array.prototype.filter.call(root.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'), function (el) {
      return !el.disabled && el.offsetParent !== null && el.getAttribute('aria-hidden') !== 'true';
    });
  }
  function trapFocus(e, root, onClose) {
    if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
    if (e.key !== 'Tab') return;
    var f = getFocusables(root); if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function setBgInert(active) {
    ['bar','root','foot','tabs','noticeSlot'].forEach(function (id) {
      var el = document.getElementById(id); if (!el) return;
      if (active) { el.setAttribute('aria-hidden','true'); try { el.inert = true; } catch (e) {} }
      else { el.removeAttribute('aria-hidden'); try { el.inert = false; } catch (e) {} }
    });
  }
  function closeSheet(fromPop) {
    if (!sheet) return;
    var s = sheet; sheet = null;
    if (!fromPop && history.state && history.state.sheet) { try { history.back(); } catch (e) {} }
    s.panel.classList.remove('is-ready');
    s.back.classList.add('is-closing');
    var o = sheetOrigin(s.opener);
    if (o) {
      s.panel.classList.add('is-anim');
      s.panel.style.transformOrigin = 'top left';
      s.panel.style.transform = 'translate(' + o.x + 'px,' + o.y + 'px) scale(' + o.s + ')';
      s.panel.style.borderRadius = '22px';
    }
    document.documentElement.classList.remove('ap-lock');
    if (!bsheet && !nsheet) setBgInert(false);
    setTimeout(function () {
      if (s.back.parentNode) s.back.parentNode.removeChild(s.back);
      if (s.opener && s.opener.focus) { try { s.opener.focus({ preventScroll: true }); } catch (e) {} }
    }, o ? 400 : 240);
  }
  function openSheet(title, build, opener) {
    if (typeof hideBanner === 'function') hideBanner(true);
    var had = !!sheet;
    if (sheet) closeSheet(true);
    var back = el('div', 'ap-back');
    var panel = el('div', 'ap-sheet'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', title); panel.tabIndex = -1;
    var head = el('div', 'ap-sheet-head');
    var x = el('button', 'ap-x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', t().close); x.onclick = function () { closeSheet(); }; head.appendChild(x);
    var body = el('div', 'ap-sheet-body'); build(body);
    panel.appendChild(head); panel.appendChild(body); back.appendChild(panel);
    sheetHost.appendChild(back);
    document.documentElement.classList.add('ap-lock');
    setBgInert(true);
    sheet = { back: back, panel: panel, body: body, opener: opener };
    panel.onkeydown = function (e) { trapFocus(e, panel, closeSheet); };
    var o = sheetOrigin(opener);
    if (o) {
      panel.style.transformOrigin = 'top left';
      panel.style.transform = 'translate(' + o.x + 'px,' + o.y + 'px) scale(' + o.s + ')';
      panel.style.borderRadius = '22px';
      back.style.opacity = '1';
    }
    try { if (had) history.replaceState({ sheet: 1 }, ''); else history.pushState({ sheet: 1 }, ''); } catch (e) {}
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      panel.classList.add('is-anim');
      panel.style.transform = 'none';
      panel.style.borderRadius = '0px';
      back.classList.add('is-open');
      setTimeout(function () { panel.classList.add('is-ready'); x.focus({ preventScroll: true }); }, 90);
    }); });
    var y0 = null, dy = 0;
    function start(e) { if (body.scrollTop > 0) return; y0 = e.touches[0].clientY; dy = 0; panel.classList.remove('is-anim'); }
    function move(e) { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 0) { panel.style.transform = 'translateY(' + dy + 'px)'; back.style.opacity = String(Math.max(0, 1 - dy / 600)); } }
    function end() { if (y0 == null) return; y0 = null; back.style.opacity = ''; panel.classList.add('is-anim'); if (dy > 110) closeSheet(); else panel.style.transform = 'none'; }
    panel.addEventListener('touchstart', start, { passive: true }); panel.addEventListener('touchmove', move, { passive: true }); panel.addEventListener('touchend', end);
  }

  /* ---------- bottom sheet (slides up, drag to dismiss) ---------- */
  var bsheet = null;
  function closeBottomSheet(fromPop) {
    if (!bsheet) return;
    var s = bsheet; bsheet = null;
    if (!fromPop && history.state && history.state.bsheet) { try { history.back(); } catch (e) {} }
    s.panel.style.transition = '';
    s.panel.style.transform = 'translateY(100%)';
    s.back.classList.remove('is-open');
    document.documentElement.classList.remove('ap-lock');
    if (!sheet && !nsheet) setBgInert(false);
    setTimeout(function () { if (s.back.parentNode) s.back.parentNode.removeChild(s.back); }, 320);
  }
  function openBottomSheet(title, build) {
    if (typeof hideBanner === 'function') hideBanner(true);
    if (bsheet) closeBottomSheet(true);
    var back = el('div', 'bs-back');
    var panel = el('div', 'bs-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', title); panel.tabIndex = -1;
    var grab = el('div', 'bs-grab'); grab.appendChild(el('span', 'bs-handle'));
    var body = el('div', 'bs-body'); build(body);
    panel.appendChild(grab); panel.appendChild(body); back.appendChild(panel);
    sheetHost.appendChild(back);
    document.documentElement.classList.add('ap-lock');
    setBgInert(true);
    bsheet = { back: back, panel: panel };
    panel.onkeydown = function (e) { trapFocus(e, panel, closeBottomSheet); };
    back.onclick = function (e) { if (e.target === back) closeBottomSheet(); };
    try { history.pushState({ bsheet: 1 }, ''); } catch (e) {}
    requestAnimationFrame(function () { requestAnimationFrame(function () { back.classList.add('is-open'); panel.style.transform = 'translateY(0)'; var f=getFocusables(panel); if(f[0]) f[0].focus({preventScroll:true}); }); });
    var y0 = null, dy = 0;
    function start(e) { y0 = e.touches[0].clientY; dy = 0; panel.style.transition = 'none'; }
    function move(e) { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = 'translateY(' + dy + 'px)'; back.style.opacity = String(Math.max(0, 1 - dy / 420)); }
    function end() { if (y0 == null) return; y0 = null; back.style.opacity = ''; panel.style.transition = ''; if (dy > 90) closeBottomSheet(); else panel.style.transform = 'translateY(0)'; }
    panel.addEventListener('touchstart', start, { passive: true }); panel.addEventListener('touchmove', move, { passive: true }); panel.addEventListener('touchend', end);
  }
  window.addEventListener('popstate', function () { if (sheet) closeSheet(true); if (bsheet) closeBottomSheet(true); if (nsheet) closePage(true); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (sheet) closeSheet(); else if (bsheet) closeBottomSheet(); else if (nsheet) closePage(); });

  var FIELD_ICONS = [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4-1 9.5-9.5-3-3L5 16l-1 4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.5l8 5.5-8 5.5z" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="9" cy="10" r="1.6" fill="currentColor"/><path d="M4 17l5-4 4 3 3-2 4 3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 8l-4 4 4 4M15 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16 11l5-3v8l-5-3z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h2l2-5 3 10 2.5-7 2 4h4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14M5 10h10M5 15h14M5 20h7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h3l6 4V5L7 9H4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M17 9a4 4 0 0 1 0 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="13" y="13" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M13 7.5h7M4 16.5h7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 8h14M7 20h10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'
  ];
  var GRADS = [
    'linear-gradient(150deg,#ff5a3c 0%,#7c4dff 100%)',
    'linear-gradient(150deg,#ff8a3d 0%,#ff3d77 100%)',
    'linear-gradient(150deg,#3dc9ff 0%,#7c4dff 100%)',
    'linear-gradient(150deg,#34d399 0%,#0ea5e9 100%)',
    'linear-gradient(150deg,#f59e0b 0%,#ef4444 100%)',
    'linear-gradient(150deg,#a855f7 0%,#ec4899 100%)'
  ];
  function grad(seed) { var v = String(seed || ''), h = 0; for (var i = 0; i < v.length; i++) h = (h * 31 + v.charCodeAt(i)) % 997; return GRADS[h % GRADS.length]; }
  function initialsOf(name) {
    var parts = String(name || '').split(/[\s\-_./]+/).filter(Boolean);
    var a = (parts[0] || '')[0] || '', b = parts.length > 1 ? (parts[1] || '')[0] || '' : (parts[0] || '')[1] || '';
    return (a + b).toUpperCase();
  }
  function catById(id) { return (D && D.categories || []).filter(function (c) { return c.id === id; })[0]; }
  function catShort(c) { return c ? pick(c.short || c.ar, c.shortEn || c.en) : ''; }
  function catLabel(s) { var c = catById(s.cat); return c ? pick(c.short || c.ar, c.shortEn || c.en) : ''; }

  function rail(items) {
    var L = t(), r = el('div', 'ap-rail');
    items.forEach(function (s) {
      var c = el('button', 'ap-railcard'); c.type = 'button';
      var art = el('div', 'ap-art'); art.style.background = grad(s.cat + s.n);
      art.appendChild(el('span', 'ap-art-lbl', catLabel(s)));
      var nm = el('span', 'ap-art-name', s.name); nm.dir = 'ltr'; art.appendChild(nm);
      c.appendChild(art);
      var row = el('div', 'ap-railrow');
      var ic = el('span', 'ap-rail-ico', initialsOf(s.name)); ic.dir = 'ltr'; row.appendChild(ic);
      var tx = el('div', 'ap-rail-tx');
      var t1 = el('span', 'ap-railname', s.name); t1.dir = 'ltr'; tx.appendChild(t1);
      tx.appendChild(el('span', 'ap-railsub', pick(s.desc, s.en)));
      row.appendChild(tx);
      row.appendChild(el('span', 'ap-pill', L.openApp));
      c.appendChild(row);
      c.onclick = function () { openDetail(s, c); };
      r.appendChild(c);
    });
    return r;
  }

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
    var L = t();
    openSheet(s.name, function (body) {
      var heroEl = el('div', 'dt-hero');
      var kick = catLabel(s);
      if (kick) heroEl.appendChild(el('p', 'dt-kicker', kick));
      var ttl = el('h2', 'dt-title' + (s.name.length > 18 ? ' is-long' : ''), s.name); ttl.dir = 'ltr'; heroEl.appendChild(ttl);
      heroEl.appendChild(el('p', 'dt-sub', pick(s.desc, s.en)));
      var row = el('div', 'dt-approw');
      var ic = el('span', 'dt-appico', initialsOf(s.name)); ic.dir = 'ltr'; row.appendChild(ic);
      var tx = el('div', 'dt-apptx');
      tx.appendChild(el('span', 'dt-appname', PL[s.plat] || ''));
      tx.appendChild(el('span', 'dt-appsub', s.upd ? L.updLbl + fmt(s.upd) : L.notRepo));
      row.appendChild(tx);
      var go = el('a', 'dt-pill', L.openApp); go.href = s.url; go.target = '_blank'; go.rel = 'noopener noreferrer';
      go.onclick = function (e) { e.stopPropagation(); };
      row.appendChild(go);
      heroEl.appendChild(row);
      body.appendChild(heroEl);

      var wrap = el('div', 'dt-body');
      wrap.appendChild(badges(s));
      var ml = metaLine(s); if (ml.children.length) wrap.appendChild(ml);
      var h = pick(s.hint, s.hint_en);
      if (h) { var hp = el('p', 'sk-hint'); hp.appendChild(el('span', null, L.installLbl)); var cd = el('code', null, h); cd.dir = 'ltr'; hp.appendChild(cd); wrap.appendChild(hp); }
      var ac = el('div', 'sk-actions');
      var a = el('a', 'sk-btn is-primary', L.open); a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; ac.appendChild(a);
      var cb = el('button', 'sk-btn', L.copy); cb.type = 'button'; cb.onclick = function () { copy(s.url, cb); }; ac.appendChild(cb);
      var al = el('button', 'sk-btn', L.addToList); al.type = 'button'; al.onclick = function () { openListPicker(s, al); }; ac.appendChild(al);
      wrap.appendChild(ac);
      var sec = el('div', 'dt-sec');
      sec.appendChild(el('h3', 'dt-sec-h', L.details));
      sec.appendChild(el('p', 'sk-full', pick(s.desc, s.en)));
      wrap.appendChild(sec);
      body.appendChild(wrap);
    }, opener);
  }


  /* ---------- nav-bar page: back chevron + small centred title ---------- */
  var nsheet = null, pageReopen = null;
  function closePage(fromPop) {
    if (!nsheet) return;
    var s = nsheet; nsheet = null; pageReopen = null;
    if (!fromPop && history.state && history.state.page) { try { history.back(); } catch (e) {} }
    s.back.classList.add('is-closing');
    document.documentElement.classList.remove('ap-lock');
    if (!sheet && !bsheet) setBgInert(false);
    setTimeout(function () { if (s.back.parentNode) s.back.parentNode.removeChild(s.back); if (s.opener && s.opener.focus) { try { s.opener.focus({preventScroll:true}); } catch(e){} } }, 260);
  }
  function openPage(title, build, opener) {
    if (typeof hideBanner === 'function') hideBanner(true);
    if (nsheet) closePage(true);
    var back = el('div', 'ap-back pg-back'); back.setAttribute('role','dialog'); back.setAttribute('aria-modal','true'); back.setAttribute('aria-label', title); back.tabIndex = -1;
    var head = el('div', 'pg-head');
    var bb = el('button', 'pg-backbtn'); bb.type = 'button'; bb.setAttribute('aria-label', t().backLbl); bb.innerHTML = ICONS.back;
    bb.onclick = function () { closePage(); };
    var ttl = el('span', 'pg-title', title); ttl.dir = 'auto';
    head.appendChild(bb); head.appendChild(ttl);
    var body = el('div', 'pg-body'); build(body);
    back.appendChild(head); back.appendChild(body);
    sheetHost.appendChild(back);
    document.documentElement.classList.add('ap-lock');
    setBgInert(true);
    nsheet = { back: back, opener: opener };
    back.onkeydown = function(e){ trapFocus(e, back, closePage); };
    try { history.pushState({ page: 1 }, ''); } catch (e) {}
    requestAnimationFrame(function () { requestAnimationFrame(function () { back.classList.add('is-open'); bb.focus({preventScroll:true}); }); });
  }
  /* ---------- list ---------- */
  function cardRow(c, s) {
    var f = favs();
    c.textContent = '';
    c.setAttribute('aria-label', s.name);
    var h = el('div', 'sk-head');
    var ic = el('span', 'sk-row-ico', initialsOf(s.name)); ic.dir = 'ltr'; h.appendChild(ic);
    var nm = el('h3', 'sk-name', s.name); nm.dir = 'ltr'; h.appendChild(nm);
    var on = f.indexOf(s.n) > -1;
    var fb = el('button', on ? 'sk-fav is-on' : 'sk-fav', on ? '\u2605' : '\u2606');
    fb.type = 'button'; fb.setAttribute('aria-pressed', on); fb.setAttribute('aria-label', (on ? t().favOn : t().favOff) + s.name);
    fb.onclick = function (e) {
      e.stopPropagation(); buzz(); toggleFav(s.n);
      if (st.tab === 'mine') { render(false); return; }
      renderTabs();
      var now = favs().indexOf(s.n) > -1;
      fb.className = now ? 'sk-fav is-on pop' : 'sk-fav';
      fb.textContent = now ? '\u2605' : '\u2606';
      fb.setAttribute('aria-pressed', now);
    };
    h.appendChild(fb); c.appendChild(h);
    c.appendChild(el('p', 'sk-desc', pick(s.desc, s.en)));
    var b = badges(s); if (b.children.length) c.appendChild(b);
    c.onclick = function () { openDetail(s, c); };
    c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(s, c); } };
  }
  function card(s) {
    var c = el('article', 'sk-card'); c.tabIndex = 0; c.setAttribute('role', 'button');
    cardRow(c, s);
    return c;
  }

  function sortFn() {
    if (st.sort === 1) return function (a, b) { return starsNum(b.stars) - starsNum(a.stars); };
    if (st.sort === 2) return function (a, b) { return (b.upd || '').localeCompare(a.upd || ''); };
    if (st.sort === 3) return function (a, b) { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); };
    return function (a, b) { return a.n - b.n; };
  }
  function kindOf(s){ return s.kind || 'skill'; }
  function domainById(id){ return (D.workDomains||[]).filter(function(d){return d.id===id;})[0]; }
  function inDomainSkill(s){
    if (st.domain === 'all') return true;
    var ds = domainById(st.domain);
    if (!ds) return true;
    return (ds.cats||[]).indexOf(s.cat) > -1;
  }
  function inDomainTool(t){
    if (st.domain === 'all') return true;
    var ds = domainById(st.domain); if(!ds) return true;
    return (ds.toolFields||[]).indexOf(t.field) > -1;
  }
  function inDomainPrompt(p){
    if (st.domain === 'all') return true;
    var ds = domainById(st.domain); if(!ds) return true;
    return (ds.promptCats||[]).indexOf(p.cat) > -1;
  }
  function inDomainModel(m){
    if (st.domain === 'all') return true;
    return st.domain === 'local'; // local LLMs belong to local domain
  }
  function filtered() {
    var q = norm(st.q.trim());
    return D.skills.filter(function (s) {
      if (st.cat === '__new' && !isNew(s)) return false;
      if (st.cat !== 'all' && st.cat !== '__new' && s.cat !== st.cat) return false;
      if (st.domain !== 'all' && !inDomainSkill(s)) return false;
      if (st.kind !== 'all' && kindOf(s) !== st.kind) return false;
      if (st.plat !== 'all' && s.plat !== st.plat && s.plat !== 'both') return false;
      if (st.top && !s.top) return false;
      if (st.price && s.price !== 'paid-tool') return false;
      return !q || norm(s.name + ' ' + pick(s.desc, s.en) + ' ' + s.url + ' ' + kindOf(s)).indexOf(q) > -1;
    }).sort(sortFn());
  }
  var listBox = null, countEl = null;
  var pool = [], pagerEl = null;
  function fillCard(c, s) { cardRow(c, s); }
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
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (count != null) b.appendChild(el('span', 'sk-chip-count', ' ' + count));
    b.onclick = fn; return b;
  }
  function activeFilters() { return (st.plat !== 'all' ? 1 : 0) + (st.top ? 1 : 0) + (st.sort ? 1 : 0) + (st.price ? 1 : 0) + (st.kind !== 'all' ? 1 : 0) + (st.domain !== 'all' ? 1 : 0); }

  function openFilters(opener) {
    openSheet(t().filters, function (body) {
      var L = t();
      function draw() {
        body.textContent = '';
        body.appendChild(el('p', 'sk-label', L.domainH));
        var rd = el('div', 'sk-wrapchips');
        rd.appendChild(chip(L.allF, st.domain === 'all', function () { st.domain = 'all'; st.page = 1; draw(); sync(); }));
        (D.workDomains||[]).forEach(function(d){ rd.appendChild(chip(pick(d.ar,d.en), st.domain===d.id, function(){ st.domain=d.id; st.page=1; draw(); sync(); })); });
        body.appendChild(rd);
        body.appendChild(el('p', 'sk-label', L.kindH));
        var rk = el('div', 'sk-wrapchips');
        [['all',L.kinds.all],['skill',L.kinds.skill],['workflow',L.kinds.workflow],['agent',L.kinds.agent]].forEach(function(k){ rk.appendChild(chip(k[1], st.kind===k[0], function(){ st.kind=k[0]; st.page=1; draw(); sync(); })); });
        body.appendChild(rk);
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
        var rs = el('button', 'sk-btn', L.reset); rs.type = 'button'; rs.onclick = function () { st.plat = 'all'; st.top = false; st.sort = 0; st.price = false; st.kind='all'; st.domain='all'; st.page = 1; draw(); sync(); }; ac.appendChild(rs);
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
    var head = el('div', 'sk-listhead');
    if (cur) head.appendChild(el('h2', 'sk-h2 is-flat', name));
    head.appendChild(el('span', 'sk-count', L.listCount(items.length)));
    page.appendChild(head);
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
    page.appendChild(box);
  }

  function scrollChipRow(r) {
    if (!r) return; var on = r.querySelector('.is-on'); if (!on) return;
    var ob = on.getBoundingClientRect(), cb = r.getBoundingClientRect();
    if (ob.left < cb.left || ob.right > cb.right) { try { on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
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
    var b = el('div', 'sk-badges'); b.appendChild(el('span', 'sk-badge is-both', pick(p.catAr, p.catEn)));
    if (p.kind) b.appendChild(el('span', 'sk-badge is-top', p.kind === 'motion' ? L.kindMotion : L.kindImage));
    b.appendChild(el('span', 'sk-badge', L.template)); c.appendChild(b);
    c.appendChild(el('p', 'sk-desc', pick(p.text, p.textEn)));
    if (p.produces) c.appendChild(el('p', 'sk-prod', L.producesLbl + pick(p.produces, p.producesEn)));
    if (p.src) {
      var sl = el('a', 'sk-link', L.srcLbl + ' \u2197'); sl.href = p.src; sl.target = '_blank'; sl.rel = 'noopener noreferrer';
      sl.onclick = function (e) { e.stopPropagation(); };
      c.appendChild(sl);
    }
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
    var n = el('div', 'sk-notes'); n.appendChild(el('p', null, L.promptsP)); page.appendChild(n);
    if (!P.length) { page.appendChild(emptyBlock(L, L.noPrompts)); return; }
    if (C.length) {
      var r = el('div', 'sk-chips');
      r.appendChild(chip(L.pAll, st.pcat === 'all', function () { st.pcat = 'all'; render(false); }));
      C.forEach(function (c) { r.appendChild(chip(pick(c.ar, c.en), st.pcat === c.id, function () { st.pcat = c.id; render(false); })); });
      page.appendChild(r);
      requestAnimationFrame(function () { scrollChipRow(r); });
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
    var h = el('section', 'hero');
    h.tabIndex = 0; h.setAttribute('role', 'button');
    h.setAttribute('aria-label', L.totd + ': ' + sk.name);
    var open = function () { openDetail(sk, h); };
    h.onclick = open;
    h.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    var top = el('div', 'hero-top');
    top.appendChild(el('span', 'hero-greet', L.hi + L.comma + firstName()));
    top.appendChild(el('span', 'hero-date', dateStr()));
    h.appendChild(top);
    h.appendChild(el('p', 'hero-kicker', L.totd));
    var nm = el('h2', 'hero-title' + (sk.name.length > 14 ? ' is-long' : ''), sk.name); nm.dir = 'ltr'; h.appendChild(nm);
    var note = T0 && pick(T0.note, T0.noteEn);
    if (note) h.appendChild(el('p', 'hero-sub', note));
    var glass = el('div', 'hero-glass');
    [[S.length, L.skill], [C.length, L.sections], [fresh, lang === 'ar' ? arNoun(fresh, 'سكيل جديد', 'سكيلين جداد', 'سكيلات جديدة', 'سكيل جديد') : (fresh === 1 ? 'new skill' : 'new skills')]].forEach(function (x) {
      var d = el('div', 'gstat'); d.appendChild(el('strong', null, x[0])); d.appendChild(el('span', null, x[1])); glass.appendChild(d);
    });
    h.appendChild(glass);
    var row = el('div', 'dt-approw');
    var ic = el('span', 'dt-appico', initialsOf(sk.name)); ic.dir = 'ltr'; row.appendChild(ic);
    var tx = el('div', 'dt-apptx');
    var an = el('span', 'dt-appname', sk.name); an.dir = 'ltr'; tx.appendChild(an);
    tx.appendChild(el('span', 'dt-appsub', catLabel(sk) || L.totd));
    row.appendChild(tx);
    row.appendChild(el('span', 'dt-pill', L.openApp));
    h.appendChild(row);
    return h;
  }

  function largeTitleText() {
    var L = t();
    var map = { all: L.titlesN[0], prompts: L.titlesN[1], news: L.titlesN[2], mine: L.titlesN[3], more: L.titlesN[4], notes: L.aboutTitle, tools: L.toolsH, models: L.modelsH, settings: L.settingsH, history: L.historyH, resources: L.resH2 };
    return map[st.tab] || L.title;
  }
  function backChip() {
    var b = el('button', 'ap-backbtn'); b.type = 'button';
    b.setAttribute('aria-label', t().backLbl);
    b.innerHTML = ICONS.back;
    b.onclick = goBack;
    return b;
  }
  function largeTitle() {
    var w = el('div', 'ap-large');
    var row = el('div', 'ap-titlerow');
    if (['notes', 'tools', 'models', 'settings','history','resources'].indexOf(st.tab) >= 0) row.appendChild(backChip());
    row.appendChild(el('h1', 'ap-large-title', largeTitleText()));
    w.appendChild(row);
    if (['notes', 'tools', 'models', 'settings','history','resources'].indexOf(st.tab) < 0) w.appendChild(el('p', 'ap-large-sub', t().updated + dateStr()));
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
    var a = (parts[0] || '')[0] || '';
    var b = parts.length > 1 ? (parts[parts.length - 1] || '')[0] || '' : (parts[0] || '')[1] || '';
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
    var n = el('div', 'sk-notes'); n.appendChild(el('p', null, L.newsP));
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
    var d = (D.meta && D.meta.lastUpdated) || '';
    if (d) w.appendChild(el('p', 'pf-updated', t().updLbl + fmt(d)));
    return w;
  }

  function goBack() {
    st.tab = st.back || 'all'; st.page = 1; render(true); window.scrollTo(0, 0);
  }
  function backBar() {
    var b = el('button', 'ap-backrow'); b.type = 'button';
    var ic = el('span', 'ap-ico'); ic.innerHTML = ICONS.back; b.appendChild(ic);
    b.appendChild(el('span', null, t().backLbl));
    b.onclick = goBack;
    return b;
  }
  function openScreen(id) {
    st.back = st.tab === id ? (st.back || 'all') : st.tab;
    st.tab = id; st.page = 1;
    render(true); window.scrollTo(0, 0);
  }
  function openMore() {
    var L = t();
    openBottomSheet(L.moreH, function (body) {
      var box = el('div', 'bs-list');
      [['tools', L.toolsH, ICONS.tools], ['models', L.modelsH, ICONS.models], ['history', L.historyH, ICONS.news], ['notes', L.aboutTitle, ICONS.notes], ['settings', L.settingsH, ICONS.settings]].forEach(function (r) {
        var b = el('button', 'bs-row'); b.type = 'button';
        var ic = el('span', 'bs-ico'); ic.innerHTML = r[2]; b.appendChild(ic);
        b.appendChild(el('span', 'bs-l', r[1]));
        b.appendChild(el('span', 'bs-ch', '\u203a'));
        b.onclick = function () { closeBottomSheet(); setTimeout(function () { openScreen(r[0]); }, 120); };
        box.appendChild(b);
      });
      body.appendChild(box);
    });
  }
  function settingsView(page) {
    var L = t();
    page.appendChild(el('p', 'sk-desc is-full', L.settingsP));
    var box = el('div', 'sk-list');
    var b1 = el('button', 'sk-card sk-set'); b1.type = 'button';
    b1.appendChild(el('span', 'sk-set-l', L.themeLbl));
    b1.appendChild(el('span', 'sk-set-v', curTheme() === 'dark' ? (lang === 'ar' ? 'ليلي' : 'Dark') : (lang === 'ar' ? 'نهاري' : 'Light')));
    b1.onclick = function () { document.getElementById('theme').click(); render(false); };
    box.appendChild(b1);
    var b2 = el('button', 'sk-card sk-set'); b2.type = 'button';
    b2.appendChild(el('span', 'sk-set-l', L.langRow));
    b2.appendChild(el('span', 'sk-set-v', lang === 'ar' ? '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' : 'English'));
    b2.onclick = function () { document.getElementById('lang').click(); render(false); };
    box.appendChild(b2);
    page.appendChild(box);
  }
  function historyView(page){
    var L=t(), H=(D.history||[]).slice().sort(function(a,b){ return String(b.date||'').localeCompare(String(a.date||'')); });
    var n=el('div','sk-notes'); n.appendChild(el('p',null,L.historyP)); page.appendChild(n);
    if(!H.length){ page.appendChild(el('p','sk-empty',L.historyEmpty)); return; }
    var box=el('div','sk-list');
    H.forEach(function(h){
      var c=el('article','sk-card');
      var head=el('div','sk-head');
      head.appendChild(el('span','sk-badge is-new', fmt(h.date)));
      if(h.type) { var ty=el('span','sk-badge', h.type); ty.dir='ltr'; head.appendChild(ty); }
      c.appendChild(head);
      c.appendChild(el('p','sk-desc is-full', pick(h.summaryAr,h.summary)));
      if(h.counts){
        var m=el('p','sk-meta');
        var parts=[];
        if(h.counts.skills!=null) parts.push((L.kinds&&L.kinds.skill||'Skills')+': '+h.counts.skills);
        if(h.counts.workflows!=null) parts.push((L.kinds&&L.kinds.workflow||'Workflows')+': '+h.counts.workflows);
        if(h.counts.agents!=null) parts.push((L.kinds&&L.kinds.agent||'Agents')+': '+h.counts.agents);
        if(h.counts.tools!=null) parts.push((L.toolsH||'Tools')+': '+h.counts.tools);
        if(h.counts.models!=null) parts.push((L.modelsH||'Local LLMs')+': '+h.counts.models);
        if(h.counts.prompts!=null) parts.push((L.promptsH||'Prompts')+': '+h.counts.prompts);
        m.textContent = parts.join(' · ');
        c.appendChild(m);
      }
      box.appendChild(c);
    });
    page.appendChild(box);
  }

  function resourcesView(page){
    var L=t();
    var intro=el('div','sk-notes');
    intro.appendChild(el('p',null, lang==='ar' ? 'اختار مجال شغلك وشوف كل اللي محتاجه: سكيلات، وورك فلو، أدوات، وكلاء، موديلات محلية، وبرومبتات.' : 'Pick your AI work domain and see what you need: skills, workflows, tools, agents, local LLMs, and prompts.'));
    page.appendChild(intro);

    var doms = (D.workDomains||[]);
    var tabs = el('div','sk-chips');
    tabs.appendChild(chip(L.allF, st.domain==='all', function(){ st.domain='all'; render(false); }));
    doms.forEach(function(d){ tabs.appendChild(chip(pick(d.ar,d.en), st.domain===d.id, function(){ st.domain=d.id; render(false); })); });
    page.appendChild(tabs);

    var r2 = el('div','sk-chips');
    var items = [['skills',L.resources.skills],['workflows',L.resources.workflows],['agents',L.resources.agents],['tools',L.resources.tools],['local',L.resources.local],['prompts',L.resources.prompts]];
    items.forEach(function(it){ r2.appendChild(chip(it[1], st.res===it[0], function(){ st.res=it[0]; render(false); })); });
    page.appendChild(r2);

    var box=el('div','sk-list');
    function showSkills(filterKind){
      var list=D.skills.filter(function(s){ return inDomainSkill(s) && (filterKind? kindOf(s)===filterKind : true); });
      if(!list.length){ box.appendChild(el('p','sk-empty',L.empty)); return; }
      list.slice(0,60).forEach(function(s){ box.appendChild(card(s)); });
    }
    if(st.res==='skills') showSkills('skill');
    else if(st.res==='workflows') showSkills('workflow');
    else if(st.res==='agents') showSkills('agent');
    else if(st.res==='tools'){
      var ts=(D.tools||[]).filter(inDomainTool);
      if(!ts.length) box.appendChild(el('p','sk-empty',L.toolsEmpty)); else ts.forEach(function(x){ box.appendChild(toolCard(x)); });
    } else if(st.res==='local'){
      var ms=(D.models||[]).filter(inDomainModel);
      if(!ms.length) box.appendChild(el('p','sk-empty',L.modelsEmpty)); else ms.forEach(function(x){ box.appendChild(modelCard(x)); });
    } else if(st.res==='prompts'){
      var ps=(D.prompts||[]).filter(inDomainPrompt);
      if(!ps.length) box.appendChild(el('p','sk-empty',L.noPrompts)); else ps.forEach(function(p){ box.appendChild(promptCard(p)); });
    }
    page.appendChild(box);
  }
  function toolsView(page) {
    var L = t(), T = D.tools || [], F = D.toolFields || [];
    if (!T.length) { page.appendChild(emptyBlock(L, L.toolsEmpty)); return; }
    var PR = [['free', L.pFree], ['freemium', L.pFreemium], ['paid', L.pPaid], ['trial', L.pTrial]];
    page.appendChild(el('p', 'sk-rowlbl', L.priceLbl));
    var r1 = el('div', 'sk-chips'); r1.setAttribute('role', 'group'); r1.setAttribute('aria-label', L.priceLbl);
    r1.appendChild(chip(L.allF, st.tprice === 'all', function () { st.tprice = 'all'; render(false); }));
    PR.forEach(function (x) { r1.appendChild(chip(x[1], st.tprice === x[0], function () { st.tprice = x[0]; render(false); }, '', T.filter(function (y) { return y.pricing === x[0]; }).length)); });
    page.appendChild(r1);
    page.appendChild(el('p', 'sk-rowlbl', L.fieldLbl));
    var r2 = el('div', 'sk-chips'); r2.setAttribute('role', 'group'); r2.setAttribute('aria-label', L.fieldLbl);
    r2.appendChild(chip(L.allF, st.tfield === 'all', function () { st.tfield = 'all'; render(false); }));
    F.forEach(function (f) { r2.appendChild(chip(pick(f.ar, f.en), st.tfield === f.id, function () { st.tfield = f.id; render(false); }, '', T.filter(function (y) { return y.field === f.id; }).length)); });
    page.appendChild(r2);
    var shown = T.filter(function (x) { return (st.tprice === 'all' || x.pricing === st.tprice) && (st.tfield === 'all' || x.field === st.tfield); });
    page.appendChild(el('p', 'sk-count', L.show(shown.length) + ' \u00b7 ' + L.verifLbl + ' ' + dateStr()));
    page.appendChild(el('h2', 'sk-h2', L.browseH));
    var grid = el('div', 'gr-grid');
    F.forEach(function (f, i) {
      var n = T.filter(function (y) { return y.field === f.id; }).length;
      var b = el('button', 'gr-tile' + (st.tfield === f.id ? ' is-on' : '')); b.type = 'button';
      b.style.background = grad(f.id);
      var ic = el('span', 'gr-ico'); ic.innerHTML = FIELD_ICONS[i % FIELD_ICONS.length]; b.appendChild(ic);
      b.appendChild(el('span', 'gr-l', pick(f.ar, f.en)));
      b.appendChild(el('span', 'gr-n', String(n)));
      b.onclick = function () { st.tfield = st.tfield === f.id ? 'all' : f.id; render(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      grid.appendChild(b);
    });
    page.appendChild(grid);
    var box = el('div', 'sk-list is-dense');
    if (!shown.length) box.appendChild(el('p', 'sk-empty', L.noField));
    shown.forEach(function (x) {
      var f = null; F.forEach(function (y) { if (y.id === x.field) f = y; });
      var a = el('button', 'sk-card'); a.type = 'button';
      a.onclick = function () { openToolDetail(x, a); };
      var h = el('div', 'sk-head'); h.appendChild(el('h3', 'sk-name', x.name));
      if (f) h.appendChild(el('span', 'sk-badge', pick(f.ar, f.en)));
      var pm = { free: 'is-top', freemium: '', paid: 'is-warn', trial: '' }[x.pricing] || '';
      var pk = { free: L.pFree, freemium: L.pFreemium, paid: L.pPaid, trial: L.pTrial }[x.pricing] || x.pricing;
      h.appendChild(el('span', 'sk-badge ' + pm, pk));
      a.appendChild(h);
      a.appendChild(el('p', 'sk-desc is-full', pick(x.good, x.goodEn)));
      var pn = pick(x.pn, x.pnEn); if (pn) a.appendChild(el('p', 'sk-price', pn));
      { var lk = el('span', 'sk-link', L.details); lk.appendChild(el('span', 'sk-link-chev', '\u203a')); a.appendChild(lk); }
      box.appendChild(a);
    });
    page.appendChild(box);
  }
  function modelsView(page) {
    var L = t(), M = D.models || [];
    if (!M.length) { page.appendChild(emptyBlock(L, L.modelsEmpty)); return; }
    var box = el('div', 'sk-list is-dense');
    M.forEach(function (m) {
      var a = el('button', 'sk-card'); a.type = 'button';
      a.onclick = function () { openModelDetail(m, a); };
      var h = el('div', 'sk-head');
      h.appendChild(el('h3', 'sk-name', m.name));
      if (m.params) h.appendChild(el('span', 'sk-badge', m.params));
      if (m.lic) { var l = el('span', 'sk-badge', loc(m.lic, m.licEn)); l.dir = 'ltr'; h.appendChild(l); }
      a.appendChild(h);
      if (m.good) a.appendChild(el('p', 'sk-desc is-full', pick(m.good, m.goodEn)));
      var bits = [];
      if (m.quant) bits.push(loc(m.quant, m.quantEn));
      if (m.ram) { var rv = loc(m.ram, m.ramEn); bits.push(lang === 'ar' ? (/^\d/.test(rv) ? rv + ' للرام' : 'الرام: ' + rv) : 'RAM ' + rv); }
      if (m.ctx) bits.push(loc(m.ctx, m.ctxEn));
      if (bits.length) {
        var mp = el('p', 'sk-price', ''); mp.dir = 'ltr';
        bits.forEach(function (bt, bi) { if (bi) mp.appendChild(document.createTextNode(' \u00b7 ')); var mi = el('span', 'mi', bt); mi.dir = 'ltr'; mp.appendChild(mi); });
        a.appendChild(mp);
      }
      if (m.bench && m.bench.length) { var bp = el('p', 'sk-price', m.bench.map(function (b) { return b.n + ' ' + b.v; }).join(' \u00b7 ')); bp.dir = 'ltr'; a.appendChild(bp); }
      { var lk = el('span', 'sk-link', L.details); lk.appendChild(el('span', 'sk-link-chev', '\u203a')); a.appendChild(lk); }
      box.appendChild(a);
    });
    page.appendChild(box);

    var U = (D.modelUpdates || []).filter(function (u) { return u.kind === 'release'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    page.appendChild(el('h2', 'sk-h2', L.boardH));
    page.appendChild(el('p', 'sk-desc is-full', L.boardP));
    if (!U.length) { page.appendChild(el('p', 'sk-empty', L.boardNone)); return; }
    var bl = el('div', 'sk-list is-dense');
    U.forEach(function (u) {
      var a = el('a', 'sk-card'); a.href = u.src; a.target = '_blank'; a.rel = 'noopener noreferrer';
      var h = el('div', 'sk-head');
      h.appendChild(el('h3', 'sk-name', u.model));
      h.appendChild(el('span', 'sk-badge is-top', L.kRelease));
      a.appendChild(h);
      var lbl = fmt(u.date);
      if (!lbl) { var mm = /^(\d+)-(\d+)$/.exec(u.date || ''); if (mm) lbl = t().months[+mm[2] - 1] + ' ' + mm[1]; }
      a.appendChild(el('p', 'sk-price', lbl));
      a.appendChild(el('p', 'sk-desc is-full', loc(u.text, u.textEn)));
      bl.appendChild(a);
    });
    page.appendChild(bl);
  }


  function specRow(label, value) {
    if (!value) return null;
    var r = el('div', 'sp-row');
    if (label) r.appendChild(el('span', 'sp-l', label));
    var v = el('span', 'sp-v', value); r.appendChild(v);
    return r;
  }
  function openToolDetail(x, opener) {
    var L = t(), F = D.toolFields || [], f = null;
    F.forEach(function (y) { if (y.id === x.field) f = y; });
    var pk = { free: L.pFree, freemium: L.pFreemium, paid: L.pPaid, trial: L.pTrial }[x.pricing] || x.pricing;
    pageReopen = function () { openToolDetail(x, null); };
    openPage(x.name, function (body) {
      var wrap = el('div', 'dt-body');
      var b = el('div', 'sk-badges');
      if (f) b.appendChild(el('span', 'sk-badge', pick(f.ar, f.en)));
      b.appendChild(el('span', 'sk-badge ' + ({ free: 'is-top', paid: 'is-warn' }[x.pricing] || ''), pk));
      wrap.appendChild(b);
      if (x.good) wrap.appendChild(el('p', 'sk-full', pick(x.good, x.goodEn)));
      var card = el('div', 'sp-card');
      var r1 = null;
      var segs = String(loc(x.pn, x.pnEn) || '').split(/\s*[؛;]\s*/).filter(Boolean);
      if (segs.length) { r1 = specRow(L.priceLbl, ' '); var vv = r1.querySelector('.sp-v'); vv.textContent = ''; segs.forEach(function (sg, i) { var sp = el('span', 'sp-seg' + (i ? ' is-next' : ''), sg); sp.dir = 'auto'; vv.appendChild(sp); }); }
      if (r1) card.appendChild(r1);
      var r2 = specRow(L.fieldLbl, f ? pick(f.ar, f.en) : ''); if (r2) card.appendChild(r2);
      var r3 = specRow(L.verifLbl, fmt(x.verified)); if (r3) card.appendChild(r3);
      if (card.children.length) wrap.appendChild(card);
      var ac = el('div', 'sk-actions');
      var a = el('a', 'sk-btn is-primary', L.openTool); a.href = x.link; a.target = '_blank'; a.rel = 'noopener noreferrer'; ac.appendChild(a);
      var cb = el('button', 'sk-btn', L.copy); cb.type = 'button'; cb.onclick = function () { copy(x.link, cb); }; ac.appendChild(cb);
      wrap.appendChild(ac);
      body.appendChild(wrap);
    }, opener);
  }
  function openModelDetail(m, opener) {
    var L = t();
    pageReopen = function () { openModelDetail(m, null); };
    openPage(m.name, function (body) {
      var wrap = el('div', 'dt-body');
      var b = el('div', 'sk-badges');
      if (m.maker) { var mk = el('span', 'sk-badge', m.maker); mk.dir = 'ltr'; b.appendChild(mk); }
      if (m.params) b.appendChild(el('span', 'sk-badge is-top', m.params));
      if (m.lic) { var lc = el('span', 'sk-badge', loc(m.lic, m.licEn)); lc.dir = 'ltr'; b.appendChild(lc); }
      wrap.appendChild(b);
      if (m.good) wrap.appendChild(el('p', 'sk-full', pick(m.good, m.goodEn)));
      var card = el('div', 'sp-card');
      [specRow(L.specLbl, loc(m.quant, m.quantEn)), specRow(L.ramLbl, loc(m.ram, m.ramEn)), specRow(L.ctxLbl, loc(m.ctx, m.ctxEn)), specRow(L.verifLbl, fmt(m.verified))].forEach(function (r) { if (r) card.appendChild(r); });
      if (card.children.length) wrap.appendChild(card);
      if (m.bench && m.bench.length) {
        wrap.appendChild(el('h3', 'dt-sec-h', L.benchLbl));
        var bc = el('div', 'sp-card');
        m.bench.forEach(function (x) { bc.appendChild(specRow(x.n, x.v)); });
        wrap.appendChild(bc);
      }
      var ac = el('div', 'sk-actions');
      var a = el('a', 'sk-btn is-primary', L.openTool); a.href = m.link; a.target = '_blank'; a.rel = 'noopener noreferrer'; ac.appendChild(a);
      var cb = el('button', 'sk-btn', L.copy); cb.type = 'button'; cb.onclick = function () { copy(m.link, cb); }; ac.appendChild(cb);
      wrap.appendChild(ac);
      body.appendChild(wrap);
    }, opener);
  }

  function renderTabs() {
    var f = favs(), L = t();
    tabsEl.textContent = '';
    tabsEl.setAttribute('aria-label', L.navLabel);
    tabsEl.setAttribute('role', 'tablist');
    ['all', 'prompts', 'news', 'mine', 'more'].forEach(function (id, i) {
      var on = (st.tab === id && id !== 'more') || (id === 'more' && ['tools', 'models', 'notes', 'settings','history','resources'].indexOf(st.tab) >= 0);
      var b = el('button', on ? 'ap-tab is-on' : 'ap-tab'); b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('aria-controls', 'root');
      b.id = 'tab-' + id;
      var ic = el('span', 'ap-ico'); ic.innerHTML = ICONS[id]; b.appendChild(ic);
      b.appendChild(el('span', 'ap-lbl', L.tabsN[i]));
      if (id === 'new') { var n = D.skills.filter(isNew).length; if (n) b.appendChild(el('span', 'ap-badge', n)); }
      b.onclick = function () {
        if (id === 'more') { openMore(); return; }
        if (st.tab !== id) { var order = ['all', 'prompts', 'news', 'mine', 'more']; st.dir = order.indexOf(id) > order.indexOf(st.tab) ? 1 : -1; st.tab = id; st.page = 1; render(true); window.scrollTo(0, 0); }
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      tabsEl.appendChild(b);
    });
  }

  function render(animate) {
    var ftEl = document.getElementById('foot'); if (ftEl) ftEl.hidden = ['notes','tools','models','settings','history','resources'].indexOf(st.tab) >= 0;
    var ttEl = document.getElementById('ttl'); if (ttEl) ttEl.textContent = largeTitleText();
    var L = t(), S = D.skills, C = D.categories;
    var fresh = S.filter(isNew);
    var page = el('div', 'ap-page' + (animate ? (st.dir < 0 ? ' slide-back' : ' slide-fwd') : ''));
    page.setAttribute('role','tabpanel');
    page.id = 'panel-main';
    var activeTab = (['all','prompts','news','mine'].indexOf(st.tab) >= 0) ? st.tab : 'more';
    page.setAttribute('aria-labelledby', 'tab-' + activeTab);
    renderTabs();
    page.appendChild(largeTitle());
    if (st.tab === 'notes') { var ac0 = authorCard(); if (ac0) page.appendChild(ac0); var bc0 = briefCard(); if (bc0) page.appendChild(bc0); page.appendChild(notes()); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'tools') { toolsView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'models') { modelsView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'settings') { settingsView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'history') { historyView(page); root.textContent = ''; root.appendChild(page); return; }
    if (st.tab === 'resources') { resourcesView(page); root.textContent = ''; root.appendChild(page); return; }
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
    sw.appendChild(fb); bar.appendChild(line);
    var counts = {}; S.forEach(function (s) { counts[s.cat] = (counts[s.cat] || 0) + 1; });
    var r1 = el('div', 'sk-chips'); r1.setAttribute('role', 'group'); r1.setAttribute('aria-label', L.byCat);
    r1.appendChild(chip(L.all, st.cat === 'all', function () { st.cat = 'all'; st.page = 1; render(false); }));
    r1.appendChild(chip(L.newChip, st.cat === '__new', function () { st.cat = '__new'; st.page = 1; render(false); }, 'is-top', S.filter(isNew).length));
    C.forEach(function (c) { r1.appendChild(chip(catShort(c), st.cat === c.id, function () { st.cat = c.id; st.page = 1; render(false); }, '', counts[c.id] || 0)); });
    bar.appendChild(r1); page.appendChild(bar);
    if (st.tab === 'all') {
      var hp = hero(); if (hp) page.appendChild(hp);
      var ip = installPill(); if (ip) page.appendChild(ip);
      if (fresh.length) {
        page.appendChild(el('h2', 'sk-h2', L.newChip));
        page.appendChild(rail(fresh.slice(0, 10)));
      }
      var qh=el('div','sk-notes'); qh.appendChild(el('h2','sk-h2', L.browseH)); page.appendChild(qh);
      var doms=(D.workDomains||[]); var grid=el('div','sk-chips');
      doms.forEach(function(d){
        var count = D.skills.filter(function(sk){ return (d.cats||[]).indexOf(sk.cat)>-1; }).length;
        grid.appendChild(chip(pick(d.ar,d.en), st.domain===d.id, function(){ st.domain=d.id; st.tab='all'; st.page=1; render(false); window.scrollTo({top:0,behavior:'smooth'}); }, '', count));
      });
      page.appendChild(grid);
      var resRow=el('div','sk-actions is-row');
      [['resources',L.resH2],['tools',L.toolsH],['models',L.modelsH],['history',L.historyH]].forEach(function(x){
        var b=el('button','sk-btn',x[1]); b.type='button'; b.onclick=function(){ openScreen(x[0]); }; resRow.appendChild(b);
      });
      page.appendChild(resRow);
    }

    countEl = el('p', 'sk-count'); page.appendChild(countEl);
    listBox = el('div', 'sk-list'); page.appendChild(listBox);
    var keep = root.querySelector('.sk-chips'); var sx = keep ? keep.scrollLeft : 0;
    root.textContent = ''; root.appendChild(page);
    r1.scrollLeft = sx;
    scrollChipRow(r1);
    renderList();
  }

  function applyLang() {
    var L = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = L.title;
    var ttl = document.getElementById('ttl'); if (ttl) ttl.textContent = largeTitleText();
    var hd = document.getElementById('hdate');
    if (hd) { try { hd.textContent = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {} }
    var lt = document.querySelector('.ap-large-title'); if (lt) lt.textContent = largeTitleText();
    var ls = document.querySelector('.ap-large-sub'); if (ls && D) ls.textContent = L.updated + dateStr();
    var ib0 = document.getElementById('install'); if (ib0) ib0.textContent = L.install;
    var ios = document.getElementById('ios'); if (ios) ios.textContent = L.ios;
    var lb = document.getElementById('lang'); if (lb) { lb.textContent = L.langBtn; lb.setAttribute('aria-label', L.langLbl); }
    var sk = document.getElementById('skip'); if (sk) sk.textContent = lang === 'en' ? 'Skip to content' : 'تخطَّ للمحتوى';
    var bell = document.getElementById('bell'); if (bell) bell.setAttribute('aria-label', L.isNew || L.newChip || (lang==='en'?'New':'الجديد'));
    var avatar = document.getElementById('avatar'); if (avatar) avatar.setAttribute('aria-label', L.aboutTitle || L.aboutH);
    var tabs = document.getElementById('tabs'); if (tabs) tabs.setAttribute('aria-label', L.navLabel);
    if (typeof applyTheme === 'function') applyTheme();
    if (D) {
      var factEl = document.getElementById('fact'); if (factEl) factEl.textContent = L.updated + dateStr();
      var ft = document.getElementById('foot'); if (ft) { ft.textContent = '';
      if (D.brief) { var bl = el('span', 'sk-footline', pick(D.brief.foot, D.brief.footEn)); ft.appendChild(bl); ft.appendChild(document.createElement('br')); }
      ft.appendChild(document.createTextNode(L.foot(dateStr()))); }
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
  lbtn.onclick = function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(LKEY, lang); } catch (e) {}
    var re = (nsheet && pageReopen) ? pageReopen : null;
    if (nsheet) closePage(true); else closeSheet();
    applyLang();
    if (D) render(false);
    if (re) setTimeout(re, 90);
  };
  applyLang();

  function load(first) {
    return fetch('data.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      if (!first && D && JSON.stringify(d.meta) === JSON.stringify(D.meta) && d.skills.length === D.skills.length) return;
      D = d; applyLang(); syncBell(); if (!sheet) render(false);
    });
  }
  var barEl = document.getElementById('bar');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (barEl) barEl.classList.toggle('is-scrolled', y > 34);
    var sk = document.querySelector('.ap-sticky');
    if (sk) sk.classList.toggle('is-scrolled', y > 140);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var avEl = document.getElementById('avatar');
  if (avEl) avEl.onclick = function () { openScreen('notes'); };

  load(true).then(function () { setTimeout(boot, 420); }).catch(function () { root.textContent = t().fail; });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && D) load(false).catch(function () {}); });

  /* ---------- new-content banner, bell, local notifications ---------- */
  var BELL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3.2.7 4.7 1.6 5.7.4.5 0 1.3-.6 1.3H5.5c-.7 0-1-.8-.6-1.3.9-1 1.6-2.5 1.6-5.7z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M10 19a2.2 2.2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var NT = {
    ar: {
      bell: 'الجديد', sheet: 'الجديد عندك', secSkills: 'سكيلات جديدة', secNews: 'أخبار جديدة', secTotd: 'سكيل النهاردة',
      banner: function (s, n) { return arCount(s, 'سكيل جديد', 'سكيلين جداد', 'سكيلات جداد', 'سكيل جديد') + ' و' + arCount(n, 'خبر جديد النهاردة', 'خبرين جداد النهاردة', 'أخبار جديدة النهاردة', 'خبر جديد النهاردة'); },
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
  function onScroll() {
    var on = window.scrollY > 40;
    if (barEl) barEl.classList.toggle('is-scrolled', on);
    var sb = document.querySelector('.ap-sticky');
    if (sb) sb.classList.toggle('is-scrolled', on);
  }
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
