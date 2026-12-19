const SITE_URL = "https://www.hassandev.sa";

export const SEO_DATE = "2026-12-17T00:00:00+03:00";
const IMAGE = `${SITE_URL}/images/demo/home-1200.webp`;

import { SERVICE_PACKAGES } from "./service-packages.js";
// صفحات مستقلة. العناوين مبنية على عبارات بحث مختلفة عن الموقع التعريفي.
// صفحات الشرح والمقالات: التخصص الآن في المواقع التعريفية فقط (ديسمبر 2026).
// كل الروابط القديمة تبقى تعمل وتعرض محتوى عن الموقع التعريفي. الظاهر في المدونة وخريطة الموقع: SEO_SHOWN فقط.
const PRICE_ROWS = {
  type: "rows",
  rows: [
    ["الباقة الأساسية", "1,500 ريال: موقع عربي مع SEO، لوحة تحكم، استضافة ودومين مجانيان لأول سنة، زر واتساب، تسليم أولي خلال ساعات"],
    ["باقة الأعمال", "2,300 ريال: كل الأساسية مع الإنجليزية ونموذج تواصل وخرائط"],
    ["الباقة الاحترافية", "3,900 ريال: كل الأعمال مع لوحة تحكم كاملة للمحتوى والهوية، صفحات المقالات، تصميم مخصص و3 تعديلات"],
    ["الباقة المتكاملة", "4,800 ريال: كل الاحترافية مع بريد داخلي وصلاحيات موظفين ودعم فني سنة"],
    ["المحتوى والهوية", "جزئي فقط"],
  ],
};
const INCLUDED = {
  type: "ul",
  items: [
    "تصميم احترافي يعكس هوية نشاطك",
    "متجاوب مع الجوال والتابلت والكمبيوتر",
    "صفحات تعرّف بنشاطك وخدماتك وطريقة التواصل معك",
    "زر واتساب ونموذج تواصل وربط خرائط قوقل",
    "تهيئة محركات البحث (SEO)",
    "استضافة مجانية و3 تعديلات بعد التسليم",
  ],
};
const FAQ = {
  type: "faq",
  items: [
    ["كم سعر الموقع التعريفي؟", "الأساسية 1,500 ريال، والأعمال 2,300، والاحترافية 3,900، والمتكاملة 4,800 ريال، ويُدفع مرة واحدة."],
    ["هل الاستضافة مشمولة؟", "نعم، كل الباقات الأربع تشمل استضافة مجانية، ودومين مجاني لأول سنة."],
    ["كم تعديل بعد التسليم؟", "تعديل واحد في الأساسية، وتعديلان في الأعمال، و3 تعديلات في الاحترافية والمتكاملة. والتعديل يعني تغيير محتوى موجود، والميزات الجديدة تتسعّر بشكل منفصل."],
    ["هل تكتبون المحتوى وتصممون الهوية؟", "نساعد في المحتوى والهوية بشكل جزئي فقط."],
  ],
};
const MORE = { type: "parts", parts: ["كل التفاصيل والمقارنة في ", { href: "/packages", text: "صفحة الباقات" }, "، ونماذج حقيقية في ", { href: "/works", text: "أعمالنا" }, "."] };

function introPage({ id, kind, title, description, keywords, h1, kicker, lead, h2 }) {
  const path = kind === "post" ? "/blog/" + id : "/" + id;
  return {
    id, kind, slug: id, path, title, description, keywords, h1, kicker,
    blocks: [
      { type: "p", text: lead },
      { type: "h2", text: h2 || "ماذا يشمل الموقع التعريفي" },
      INCLUDED,
      { type: "h2", text: "الأسعار" },
      PRICE_ROWS,
      { type: "h2", text: "أسئلة شائعة" },
      FAQ,
      MORE,
    ],
  };
}

const DESC = "موقع رسمي للشركات (عربي + إنجليزي) في أربع باقات: الأساسية بـ 1,500 ريال، والأعمال بـ 2,300 ريال، والاحترافية بـ 3,900 ريال، والمتكاملة بـ 4,800 ريال، من المطور حسن المتخصص في المواقع التعريفية.";
const KW = "موقع تعريفي, تصميم موقع تعريفي, تصميم مواقع, موقع شركة, المطور حسن";

export const SEO_PAGES = [
  introPage({ id: "programming-company-saudi", kind: "landing",
    title: "شركة برمجة في السعودية | تصميم مواقع تعريفية",
    description: "شركة برمجة في السعودية متخصصة في المواقع التعريفية: " + DESC, keywords: "شركة برمجة, شركة برمجة في السعودية, شركة تصميم مواقع, " + KW,
    h1: "شركة برمجة في السعودية متخصصة في المواقع التعريفية", kicker: "شركة برمجة · الرياض",
    lead: "إذا كنت تبحث عن شركة برمجة في السعودية لموقع شركتك أو نشاطك، فالأهم أن تعرف ماذا سيُسلَّم لك وكم ستدفع قبل أن تبدأ. أنا المطور حسن، أعمل من الرياض مباشرة ومتخصص في المواقع التعريفية فقط، بعرض سعر وعقد رسمي على hassandev.sa." }),
  introPage({ id: "app-design-saudi", kind: "landing",
    title: "تصميم موقع تعريفي لنشاطك في السعودية | المطور حسن", description: DESC, keywords: KW,
    h1: "تصميم موقع تعريفي لنشاطك في السعودية", kicker: "مواقع تعريفية",
    lead: "نتخصص الآن في المواقع التعريفية فقط: موقع احترافي يعرّف بنشاطك وخدماتك ويعكس هويتك جيداً، ويصل إليه عملاؤك من الجوال والكمبيوتر." }),
  introPage({ id: "create-online-store", kind: "landing",
    title: "انشاء موقع تعريفي احترافي | المطور حسن", description: DESC, keywords: "انشاء موقع, انشاء موقع تعريفي, " + KW,
    h1: "انشاء موقع تعريفي احترافي لنشاطك", kicker: "انشاء موقع",
    lead: "انشاء موقع تعريفي يبدأ بفهم نشاطك وعملائك، ثم تصميم يعكس هويتك، ثم إطلاق على نطاقك، في أربع باقات: الأساسية بـ 1,500 ريال، والأعمال بـ 2,300 ريال، والاحترافية بـ 3,900 ريال، والمتكاملة بـ 4,800 ريال." }),
  introPage({ id: "matjar-tatbeeq-1500", kind: "post",
    title: "موقع تعريفي يعمل على الجوال | المطور حسن", description: DESC, keywords: KW,
    h1: "موقع تعريفي يعمل على الجوال كما يعمل على الكمبيوتر", kicker: "مواقع تعريفية",
    lead: "أغلب زوار موقعك يأتون من الجوال، لذلك يُصمَّم كل موقع تعريفي ليظهر مرتباً وسريعاً على الجوال أولاً، ثم التابلت والكمبيوتر." }),
  introPage({ id: "tasmeem-mawqea-elektroni", kind: "post",
    title: "تصميم موقع الكتروني تعريفي | أربع باقات من 1,500 إلى 4,800 ريال", description: "تصميم موقع الكتروني تعريفي لنشاطك أو شركتك: " + DESC, keywords: "تصميم موقع الكتروني, " + KW,
    h1: "تصميم موقع الكتروني تعريفي يعكس هوية نشاطك", kicker: "تصميم مواقع",
    lead: "تصميم موقع الكتروني تعريفي يعني أن يجد عميلك من أنت وماذا تقدّم وكيف يتواصل معك خلال ثوانٍ. هذا ما نتخصص فيه: مواقع تعريفية فقط، ونتقنها." }),
  introPage({ id: "asaar-tasmeem-matjar", kind: "post",
    title: "اسعار تصميم موقع تعريفي | 2,300 ريال", description: DESC, keywords: "اسعار تصميم المواقع, " + KW,
    h1: "اسعار تصميم الموقع التعريفي: أربع باقات واضحة", kicker: "الأسعار",
    lead: "سعر الموقع التعريفي واضح من البداية: 1,500 ريال للأساسية و2,300 للأعمال و3,900 للاحترافية و4,800 للمتكاملة، والخدمات الإضافية منفصلة بأسعار مكتوبة." }),
  introPage({ id: "badil-salla-zid", kind: "post",
    title: "موقع تعريفي باسم نشاطك ونطاقك | المطور حسن", description: DESC, keywords: KW,
    h1: "موقع تعريفي باسم نشاطك وعلى نطاقك", kicker: "مواقع تعريفية",
    lead: "موقعك التعريفي يحمل اسم نشاطك ويُنشر على نطاقك، بتصميم خاص يعكس هويتك ويعرّف بخدماتك." }),
  introPage({ id: "matjar-jahiz-1500", kind: "post",
    title: "موقع تعريفي بهويتك وجاهز للإطلاق | المطور حسن", description: DESC, keywords: KW,
    h1: "موقع تعريفي بهويتك، جاهز للإطلاق", kicker: "مواقع تعريفية",
    lead: "تتابع العمل على رابط تجريبي حتى يصبح الموقع جاهزاً بهويتك، ثم يُطلق على نطاقك، ومعه 3 تعديلات بعد التسليم." }),
  introPage({ id: "amal-matjar-elektroni", kind: "post",
    title: "عمل موقع تعريفي من الفكرة إلى الإطلاق | المطور حسن", description: DESC, keywords: "عمل موقع, " + KW,
    h1: "عمل موقع تعريفي من الفكرة إلى الإطلاق", kicker: "مواقع تعريفية",
    lead: "عمل الموقع التعريفي يمر بأربع خطوات: نفهم نشاطك، عرض سعر وعقد رسمي، بناء على رابط تجريبي، ثم إطلاق على نطاقك." }),
  introPage({ id: "tasmeem-matjar-elektroni", kind: "post",
    title: "تصميم موقع تعريفي في السعودية | المطور حسن", description: DESC, keywords: KW,
    h1: "تصميم موقع تعريفي في السعودية", kicker: "تصميم مواقع",
    lead: "من الرياض نصمم مواقع تعريفية للشركات والأنشطة في كل مناطق المملكة، بتعامل مباشر وعرض سعر وعقد رسمي." }),
];

// الصفحات الظاهرة في المدونة وروابط «صفحات ذات صلة» وخريطة الموقع (روابطها لا تذكر خدمات لم تعد تُقدَّم)
export const SEO_SHOWN = new Set(["programming-company-saudi", "tasmeem-mawqea-elektroni"]);

export const seoPosts = () => SEO_PAGES.filter((p) => p.kind === "post");
export const seoLandings = () => SEO_PAGES.filter((p) => p.kind === "landing");
export const getSeoPage = (id) => SEO_PAGES.find((p) => p.id === id);
export const getPostBySlug = (slug) => SEO_PAGES.find((p) => p.kind === "post" && p.slug === slug);

export function pageMeta(page) {
  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: page.path },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: "ar_SA",
      url: page.path,
      title: page.title,
      description: page.description,
      images: [IMAGE],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [IMAGE] },
  };
}

export function articleJsonLd(page) {
  const url = `${SITE_URL}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: page.h1,
        description: page.description,
        inLanguage: "ar",
        datePublished: SEO_DATE,
        dateModified: SEO_DATE,
        mainEntityOfPage: url,
        image: [IMAGE],
        author: { "@type": "Person", name: "المطور حسن", url: `${SITE_URL}/` },
        publisher: { "@type": "Organization", name: "المطور حسن", url: `${SITE_URL}/`, logo: `${SITE_URL}/images/brand-logo.png` },
      },
      {
        "@type": "Product",
        name: "تصميم موقع تعريفي",
        description: "موقع رسمي للشركات (عربي + إنجليزي) في أربع باقات: الأساسية بـ 1,500 ريال، والأعمال بـ 2,300 ريال، والاحترافية بـ 3,900 ريال، والمتكاملة بـ 4,800 ريال.",
        image: IMAGE,
        brand: { "@type": "Brand", name: "المطور حسن" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "SAR",
          lowPrice: "1500",
          highPrice: "4800",
          offerCount: 4,
          availability: "https://schema.org/InStock",
          url,
          offers: [
            ...SERVICE_PACKAGES.map((p) => ({ "@type": "Offer", name: p.title[0], price: String(p.price), priceCurrency: "SAR" })),
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
          ...(page.kind === "post"
            ? [{ "@type": "ListItem", position: 2, name: "المدونة", item: `${SITE_URL}/blog` }, { "@type": "ListItem", position: 3, name: page.title, item: url }]
            : [{ "@type": "ListItem", position: 2, name: page.title, item: url }]),
        ],
      },
    ],
  };
}
