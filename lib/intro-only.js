// التخصص في المواقع التعريفية فقط (ديسمبر 2026): يُطبَّق على المحتوى المحفوظ عند كل قراءة،
// فأي نص محفوظ يذكر المتاجر أو التطبيقات أو الأنظمة يأخذ النص الجديد، وصورة حسن الشخصية لا تظهر.
// الخانات التي عدّلها صاحب الموقع بنص لا يذكر هذه الخدمات تبقى كما هي.
import { HOME_DESC_AR, HOME_DESC_EN, HOME_KEYWORDS_AR, HOME_KEYWORDS_EN, HOME_TITLE_AR, HOME_TITLE_EN } from "./home-landing.js";

// أي ذكر لخدمة لم تعد تُقدَّم
export const OFF_TOPIC = /متجر|متاجر|تطبيق|محاماة|أملاك|أنظمة|المحاسب المحترف|أمن سيبراني|الأمن السيبراني|\bstores?\b|e-?commerce|\bapps?\b|mobile app|law office|property|systems?\b|cyber/i;

// صورة حسن الشخصية: لا تظهر في الموقع
const PERSONAL_PHOTOS = /about-photo|hassan|portrait|حسن/i;

const AR = {
  seo: { title: HOME_TITLE_AR, description: HOME_DESC_AR, keywords: HOME_KEYWORDS_AR },
  brand: { tagline: "تصميم مواقع تعريفية" },
  hero: {
    badge: "متخصصون في المواقع التعريفية · الرياض",
    subtitle: "مواقع تعريفية سريعة وآمنة تعكس هوية نشاطك، يبنيها مطوّر واحد يتابع موقعك من الفكرة حتى الإطلاق. مواقع رسمية للشركات: الاحترافية 4,800 ريال، والمميزة 7,300 ريال.",
  },
  about: {
    role: "مطوّر مواقع تعريفية · ممارس عمل حر مرخّص",
    bio: "أساعد الشركات والأنشطة على بناء حضور رقمي احترافي بموقع تعريفي يعكس هويتهم جيداً.\nأعمل معك مباشرة من الفكرة حتى الإطلاق، مع تعديلات مرنة بعد التسليم.",
  },
  titles: {
    packages: "باقات {المواقع التعريفية}",
    packagesSub: "الباقة الاحترافية بـ 4,800 ريال، والباقة المميزة بـ 7,300 ريال.",
    addons: "خدمات {إضافية}",
    addonsSub: "",
  },
};

const EN = {
  seo: { title: HOME_TITLE_EN, description: HOME_DESC_EN, keywords: HOME_KEYWORDS_EN },
  brand: {},
  hero: {
    badge: "Introductory website specialists · Riyadh",
    subtitle: "Fast, secure introductory websites that reflect your identity, built by one developer who follows your site from idea to launch. Official company sites: Professional 4,800 SAR, Premium 7,300 SAR.",
  },
  about: {
    role: "Introductory website developer · Licensed freelancer",
    bio: "I help companies and businesses build a professional digital presence with an introductory website that truly reflects their identity.\nI work with you directly from idea to launch, with flexible revisions after delivery.",
  },
  titles: {
    packages: "Introductory website {packages}",
    packagesSub: "Professional package for 4,800 SAR, and Premium for 7,300 SAR.",
    addons: "{Add-on} services",
    addonsSub: "Services separate from the packages, added to your site when you need them.",
  },
};

// السعر القديم في أي نص (قبل التخصص): 150 و850 و1,700 و4,900 و7,900 و8,500 و10,900 و300 للدعم وغيرها
export const OLD_PRICE = /(?<![\d,٬])(?:150|320|850|300|1[,٬]?700|2[,٬]?300|4[,٬]?500|4[,٬]?900|7[,٬]?900|8[,٬]?500|10[,٬]?900|12[,٬]?000|12[,٬]?500|14[,٬]?000|14[,٬]?900|16[,٬]?500|16[,٬]?900|17[,٬]?300|22[,٬]?500|27[,٬]?900|32[,٬]?000|9[,٬]?900|6[,٬]?500|65[,٬]?900)(?![\d,٬])|ثلاث باقات|[Tt]hree packages|خمس باقات|[Ff]ive packages|باقة الأفراد|Individuals package|باقة الشركات والمؤسسات|Companies & Establishments|الشاملة|Comprehensive|الشركات الكبيرة|Large Companies/;

// الباقات المُزالة (الأساسية 1,500 والأعمال، والاحترافية السابقة 3,900 والمتكاملة 4,800، والشركات 2,300): أي نص محفوظ يذكرها يأخذ النص الحالي
export const REMOVED_PACKAGES_TEXT = /(?<![\d,٬])(?:1[,٬]?500|2[,٬]?300|3[,٬]?900)(?![\d,٬])|الباقة المتكاملة|\bComplete package\b|أربع باقات|[Ff]our (?:website )?packages|الباقة الأساسية|باقة الأعمال|\bBasic package\b|\bBusiness package\b|كل الأساسية|كل الأعمال|Everything in Basic|Everything in Business|باقة واحدة كاملة|one complete all-inclusive|الكاملة المتكاملة|Complete all-inclusive|موقع كامل خاص بك فقط|Your own complete website|باقة الشركات والمؤسسات|Companies & Establishments/;

const stale = (v) => typeof v === "string" && (OFF_TOPIC.test(v) || OLD_PRICE.test(v) || REMOVED_PACKAGES_TEXT.test(v));

function fix(section, fresh, force = []) {
  if (!section || typeof section !== "object") return section;
  const out = { ...section };
  for (const [k, v] of Object.entries(fresh)) {
    if (force.includes(k) || stale(out[k]) || !String(out[k] ?? "").trim()) out[k] = v;
  }
  return out;
}

function fixAbout(about, fresh) {
  if (!about || typeof about !== "object") return about;
  const out = fix(about, fresh);
  // الصورة الشخصية تُزال من الموقع
  if (!out.photo || PERSONAL_PHOTOS.test(String(out.photo))) out.photo = "";
  if (Array.isArray(out.highlights)) out.highlights = out.highlights.filter((h) => !stale(String(h)));
  return out;
}

function fixLang(c, fresh, en) {
  const out = { ...c };
  // لا خدمات إضافية مُعلنة: الباقة الحالية تشمل ربط الإيميل الرسمي
  if (Array.isArray(out.addons)) out.addons = [];
  if (out.seo) out.seo = fix(out.seo, fresh.seo, ["title", "description", ...["keywords"].filter((k) => stale(String(out.seo[k] || "")))]);
  if (out.brand && fresh.brand.tagline) out.brand = fix(out.brand, fresh.brand);
  if (out.hero) out.hero = fix(out.hero, fresh.hero, ["subtitle"]);
  if (out.titles) out.titles = fix(out.titles, fresh.titles, ["packages", "packagesSub", "addons", "addonsSub"]);
  if (out.about) out.about = fixAbout(out.about, fresh.about);
  if (Array.isArray(out.gallery)) out.gallery = out.gallery.filter((g) => !stale(String(g?.caption || "")));
  if (Array.isArray(out.features)) out.features = out.features.map((f) => (f && stale(String(f.desc || "")) ? { ...f } : f));
  return out;
}

export function introOnlyContent(content) {
  if (!content || typeof content !== "object") return content;
  const next = fixLang(content, AR, false);
  if (next.en && typeof next.en === "object") next.en = fixLang(next.en, EN, true);
  return next;
}
