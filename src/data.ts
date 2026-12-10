export type Lang = 'ar' | 'en';
export type Kind = 'skill' | 'workflow' | 'agent';

export interface Skill {
  n: number; name: string; url: string; cat: string; kind?: Kind; plat?: string;
  stars?: string; upd?: string; desc?: string; en?: string; added?: string; top?: boolean; price?: string;
}
export interface Tool { id: string; name: string; field: string; pricing: string; pn?: string; pnEn?: string; good?: string; goodEn?: string; link: string; verified?: string; added?: string; }
export interface Prompt { id: string; cat: string; catAr?: string; catEn?: string; title: string; titleEn?: string; text: string; textEn?: string; }
export interface Model { id: string; name: string; maker?: string; params?: string; quant?: string; ram?: string; ctx?: string; lic?: string; link: string; good?: string; goodEn?: string; verified?: string; quantEn?: string; ramEn?: string; ctxEn?: string; bench?: {n:string;v:string}[]; downloads?: number|null; }
export interface NewsItem { id?: string; date: string; cat: string; source: string; url: string; title: string; titleAr?: string; summary?: string; summaryAr?: string; }
export interface HistoryItem { date: string; type: string; summary: string; summaryAr?: string; counts?: Record<string, number>; added?: any; }
export interface WorkDomain { id: string; ar: string; en: string; icon?: string; cats?: string[]; toolFields?: string[]; promptCats?: string[]; }
export interface Category { id: string; ar?: string; en?: string; short?: string; shortEn?: string; desc?: string; descEn?: string; }
export interface ToolField { id: string; ar: string; en: string; }
export interface AuthorLink { label: string; url: string; }
export interface Author {
  name?: string; nameEn?: string; title?: string; titleEn?: string; bio?: string; bioEn?: string;
  tags?: string[]; tagsEn?: string[]; links?: AuthorLink[]; email?: string; phone?: string;
  cvFile?: string; cvLabel?: string; cvLabelEn?: string; location?: string; locationEn?: string; whatsapp?: string;
}

export interface DataFile {
  meta: { lastUpdated?: string; autoUpdate?: string; historyEnabled?: boolean; counts?: Record<string, number>; [k:string]: any };
  categories: Category[];
  skills: Skill[];
  tools: Tool[];
  prompts: Prompt[];
  promptCats: {id:string; ar:string; en:string}[];
  toolFields: ToolField[];
  models: Model[];
  news: NewsItem[];
  history: HistoryItem[];
  workDomains: WorkDomain[];
  author?: Author;
  [k:string]: any;
}

export function pick(ar?: string, en?: string, lang: Lang = 'ar') {
  return (lang === 'en' ? (en || ar) : (ar || en)) || '';
}

export function safeHttpUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url, window.location.origin);
    if (u.protocol === 'https:') return u.href;
    return null;
  } catch { return null; }
}

export function fmtDate(iso?: string, lang: Lang = 'ar') {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { year:'numeric', month:'short', day:'numeric', timeZone:'UTC' });
}

export function domainForSkill(skill: Skill, domains: WorkDomain[]): WorkDomain | undefined {
  return domains.find(d => (d.cats || []).includes(skill.cat)) || domains[0];
}
export function inDomainSkill(skill: Skill, domainId: string, domains: WorkDomain[]) {
  if (domainId === 'all') return true;
  const d = domains.find(x => x.id === domainId);
  return !!d && (d.cats || []).includes(skill.cat);
}
export function inDomainTool(tool: Tool, domainId: string, domains: WorkDomain[]) {
  if (domainId === 'all') return true;
  const d = domains.find(x => x.id === domainId);
  return !!d && (d.toolFields || []).includes(tool.field);
}
export function inDomainPrompt(p: Prompt, domainId: string, domains: WorkDomain[]) {
  if (domainId === 'all') return true;
  const d = domains.find(x => x.id === domainId);
  return !!d && (d.promptCats || []).includes(p.cat);
}
export function inDomainModel(_m: Model, domainId: string) {
  return domainId === 'all' || domainId === 'local';
}

export const UI = {
  ar: {
    app: 'أدوات AI', updated: 'آخر تحديث', search: 'ابحث...', all: 'الكل', domain: 'مجال الشغل',
    skills: 'السكيلات', workflows: 'وورك فلو', agents: 'الوكلاء', tools: 'الأدوات', local: 'موديلات محلية', prompts: 'البرومبتات',
    resources: 'الموارد', history: 'السجل', news: 'الأخبار', settings: 'الإعدادات',
    home: 'الرئيسية', notifications: 'الإشعارات', about: 'عني', updates: 'تحديثات البيانات', links: 'روابط',
    favorites: 'المحفوظات', myFeed: 'حسب اهتمامي', explore: 'استكشف', myInterests: 'اهتماماتي',
    pickInterests: 'اختار اهتماماتك', save: 'حفظ', clear: 'مسح', done: 'تم', details: 'التفاصيل',
    noFavs: 'لسه مفيش محفوظات. احفظ أي عنصر في قائمة.',
    kind: 'النوع', platform: 'المنصة', open: 'فتح', copy: 'نسخ', copied: 'اتنسخ', source: 'المصدر',
    noResults: 'مفيش نتائج.', historyNote: 'سجل التحديثات اليومية والإضافات الجديدة.', dailyAuto: 'تحديث يومي تلقائي',
    language: 'اللغة', theme: 'المظهر', dark: 'الوضع الداكن', light: 'فاتح', system: 'حسب النظام',
    counts: 'الإحصائيات', verified: 'آخر تحقق', free: 'مجاني', paid: 'مدفوع', freemium: 'مجاني/مدفوع', trial: 'تجربة',
    cat: 'التصنيف', install: 'تثبيت/استخدام', stars: 'نجوم', date: 'التاريخ', view: 'النوع',
    top: 'مميز', latest: 'الأحدث', field: 'المجال', modelSize: 'الحجم', ram: 'RAM', ctx: 'السياق',
    newsNote: 'آخر أخبار وأدوات AI من مصادر محددة (تحديث يومي).', safeLink: 'لينك غير آمن تم منعه', total: 'النتائج',
    collections: 'القوائم', newList: 'قائمة جديدة', listName: 'اسم القائمة', color: 'اللون', icon: 'الأيقونة',
    addToList: 'حفظ في قائمة', savedTo: 'محفوظ في', create: 'إنشاء', cancel: 'إلغاء', edit: 'تعديل', delete: 'حذف',
    allItems: 'كل العناصر', manageLists: 'إدارة القوائم', chooseLang: 'اختر اللغة',
    today: 'اليوم', forYou: 'لك', discover: 'اكتشف', seeAll: 'عرض الكل',
    browseDomains: 'تصفح حسب مجال الشغل', domains: 'مجالات', showAllDomains: 'كل المجالات', showFewer: 'عرض أقل',
    changeDomain: 'تغيير المجال', resetFilters: 'مسح الفلاتر', showMore: 'عرض المزيد', related: 'عناصر مشابهة',
    filters: 'فلترة', sort: 'الترتيب', pricing: 'السعر', layoutList: 'عرض كقائمة', layoutGrid: 'عرض كشبكة',
    newBadge: 'جديد', copyPrompt: 'نسخ البرومبت', share: 'مشاركة', items: 'عنصر', noResultsHint: 'جرّب كلمة تانية أو امسح الفلاتر.',
    searchIn: 'ابحث في', toolFinder: 'مساعد اختيار الأداة', toolFinderSub: 'اختار مجالك وميزانيتك ونرشحلك',
  },
  en: {
    app: 'AI Tools', updated: 'Last updated', search: 'Search...', all: 'All', domain: 'Work domain',
    skills: 'Skills', workflows: 'Workflows', agents: 'Agents', tools: 'Tools', local: 'Local LLMs', prompts: 'Prompts',
    resources: 'Resources', history: 'History', news: 'News', settings: 'Settings',
    home: 'Home', notifications: 'Notifications', about: 'About me', updates: 'Data updates', links: 'Links',
    favorites: 'Saved', myFeed: 'My feed', explore: 'Explore', myInterests: 'My interests',
    pickInterests: 'Pick your interests', save: 'Save', clear: 'Clear', done: 'Done', details: 'Details',
    noFavs: 'No saved items yet. Save any item to a list.',
    kind: 'Type', platform: 'Platform', open: 'Open', copy: 'Copy', copied: 'Copied', source: 'Source',
    noResults: 'No results.', historyNote: 'Daily updates and newly added items.', dailyAuto: 'Daily auto update',
    language: 'Language', theme: 'Theme', dark: 'Dark mode', light: 'Light', system: 'System',
    counts: 'Counts', verified: 'Verified', free: 'Free', paid: 'Paid', freemium: 'Freemium', trial: 'Trial',
    cat: 'Category', install: 'Install/Use', stars: 'Stars', date: 'Date', view: 'Type',
    top: 'Top', latest: 'Latest', field: 'Field', modelSize: 'Size', ram: 'RAM', ctx: 'Context',
    newsNote: 'Latest AI news/tools from selected sources (daily updates).', safeLink: 'Unsafe link blocked', total: 'Results',
    collections: 'Lists', newList: 'New list', listName: 'List name', color: 'Color', icon: 'Icon',
    addToList: 'Save to list', savedTo: 'Saved to', create: 'Create', cancel: 'Cancel', edit: 'Edit', delete: 'Delete',
    allItems: 'All items', manageLists: 'Manage lists', chooseLang: 'Choose language',
    today: 'Today', forYou: 'For you', discover: 'Discover', seeAll: 'See all',
    browseDomains: 'Browse by work domain', domains: 'domains', showAllDomains: 'All domains', showFewer: 'Show fewer',
    changeDomain: 'Change domain', resetFilters: 'Clear filters', showMore: 'Show more', related: 'Related',
    filters: 'Filters', sort: 'Sort', pricing: 'Pricing', layoutList: 'List view', layoutGrid: 'Grid view',
    newBadge: 'New', copyPrompt: 'Copy prompt', share: 'Share', items: 'items', noResultsHint: 'Try another word or clear the filters.',
    searchIn: 'Search in', toolFinder: 'Tool finder', toolFinderSub: 'Pick your domain and budget, get picks',
  }
} as const;
