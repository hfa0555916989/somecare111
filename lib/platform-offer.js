// نموذج أسعار منصة المتجر المستقلة. المصدر الوحيد للأرقام الظاهرة للزائر.
// لا توجد اشتراكات. الموقع التعريفي 4,900 / 7,900 / 10,900، والمتجر 8,500 / 16,500 / 22,500،
// والموقع الخدمي مع التطبيق 10,900 / 14,900 / تبدأ من 19,900، والأنظمة 7,900 / 12,500 / 17,300. التفاصيل في service-packages.js.
// بوابات الدفع والشحن وفاتورة زاتكا جزء من المنصة.
// لا يُدّعى نظام محاسبي ولا توليد بنرات بالذكاء الاصطناعي ولا استيراد بالذكاء الاصطناعي.

import { HOME_DESC_AR, HOME_DESC_EN } from "./home-landing.js";

export const STORE_PRICE = 8500; // قديم: لم يعد يُعرض
export const WEBSITE_PRICE = 16900;
export const WEBSITE_BILINGUAL_PRICE = 27900;

export const PURCHASE_NAME = "موقع تعريفي";
export const PURCHASE_NAME_EN = "Introductory website";
// أسماء قديمة تُستخدم في أماكن أخرى
export const SUBSCRIPTION_NAME = PURCHASE_NAME;
export const SUBSCRIPTION_NAME_EN = PURCHASE_NAME_EN;

export const WA_TEXT = "السلام عليكم، أبغى أستفسر عن باقات المواقع التعريفية";

export const OFFER_DESC_AR =
  "متخصصون في المواقع التعريفية — موقعك يعكس هويتك جيداً. موقع تعريفي عربي فقط بـ 16,900 ريال، أو عربي وإنجليزي بـ 27,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.";

export const OFFER_DESC_EN =
  "Specialists in introductory websites — a website that truly reflects your identity. Arabic only for 16,900 SAR, or Arabic and English for 27,900 SAR, with free global hosting and 3 revisions after delivery.";

const FAST_AR = "تسليم سريع، والموعد يتوقف على تسليمك للمحتوى في وقته";
const FAST_EN = "Fast delivery, and the date depends on you providing the content on time";

export const PURCHASE_FEATURES_AR = [
  "تصميم احترافي يعكس هوية نشاطك",
  "متجاوب مع الجوال والتابلت والكمبيوتر",
  "زر واتساب ونموذج تواصل",
  "تهيئة محركات البحث (SEO)",
  "استضافة عالمية مجانية",
  "3 تعديلات بعد التسليم",
  FAST_AR,
];
export const PURCHASE_FEATURES_EN = [
  "A professional design that reflects your business identity",
  "Responsive on mobile, tablet and desktop",
  "WhatsApp button and contact form",
  "Search engine optimization (SEO) setup",
  "Free global hosting",
  "3 revisions after delivery",
  FAST_EN,
];
export const SUBSCRIPTION_FEATURES_AR = PURCHASE_FEATURES_AR;
export const SUBSCRIPTION_FEATURES_EN = PURCHASE_FEATURES_EN;

// بطاقتا الرئيسية: باقتا الموقع التعريفي فقط (كل بطاقة تفتح صفحة الباقة المطابقة لها)
export const STORE_PACKAGES_AR = [];
export const STORE_PACKAGES_EN = [];

export const PROJECT_PACKAGES_AR = [
  {
    label: "مواقع تعريفية",
    icon: "monitor",
    name: "موقع تعريفي عربي فقط",
    pricePrefix: "",
    price: "16,900",
    unit: "ريال",
    desc: "موقع تعريفي احترافي باللغة العربية يعكس هوية نشاطك، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.",
    features: PURCHASE_FEATURES_AR.slice(0, 6),
    oneTime: true,
    image: "",
    featured: false,
  },
  {
    label: "مواقع تعريفية",
    icon: "monitor",
    name: "موقع تعريفي عربي وإنجليزي",
    pricePrefix: "",
    price: "27,900",
    unit: "ريال",
    desc: "موقع تعريفي احترافي بالعربي والإنجليزي يعكس هوية نشاطك، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.",
    features: [...PURCHASE_FEATURES_AR.slice(0, 6), "الموقع بالعربي والإنجليزي"],
    oneTime: true,
    image: "",
    featured: true,
  },
];

export const PROJECT_PACKAGES_EN = [
  {
    label: "Introductory websites",
    name: "Arabic-only introductory website",
    pricePrefix: "",
    unit: "SAR",
    desc: "A professional Arabic introductory website that reflects your identity, with free global hosting and 3 revisions after delivery.",
    features: PURCHASE_FEATURES_EN.slice(0, 6),
  },
  {
    label: "Introductory websites",
    name: "Arabic + English introductory website",
    pricePrefix: "",
    unit: "SAR",
    desc: "A professional Arabic and English introductory website that reflects your identity, with free global hosting and 3 revisions after delivery.",
    features: [...PURCHASE_FEATURES_EN.slice(0, 6), "Arabic and English website"],
  },
];

export const PACKAGES_AR = [...PROJECT_PACKAGES_AR];
export const PACKAGES_EN = [...PROJECT_PACKAGES_EN];

// الخدمات الإضافية (منفصلة عن الباقات): نفس القائمة في lib/service-packages.js (INTRO_ADDONS)
export const ADDONS_AR = [
  { icon: "bell", title: "بريد إلكتروني رسمي داخل لوحة التحكم", desc: "بريد على نطاق نشاطك تستقبل وترد منه من داخل لوحة التحكم.", price: "12,000 ريال" },
  { icon: "shield", title: "استضافة محلية ودومين سعودي", desc: "استضافة داخل السعودية ودومين سعودي (.sa) باسم نشاطك.", price: "12,000 ريال" },
  { icon: "chart", title: "لوحة تحكم للموقع", desc: "لوحة تحكم تعدّل منها نصوص موقعك وصوره بنفسك.", price: "14,000 ريال" },
  { icon: "award", title: "المحتوى والهوية", desc: "نساعد في المحتوى والهوية بشكل جزئي فقط.", price: "جزئي فقط" },
];

export const ADDONS_EN = [
  { title: "Official email inside the dashboard", desc: "Email on your business domain, received and answered from inside the dashboard.", price: "12,000 SAR" },
  { title: "Local hosting and a Saudi domain", desc: "Hosting inside Saudi Arabia and a Saudi (.sa) domain in your business name.", price: "12,000 SAR" },
  { title: "Site dashboard", desc: "A dashboard to edit your site's text and images yourself.", price: "14,000 SAR" },
  { title: "Content and identity", desc: "We help with content and identity partially only.", price: "Partial only" },
];

export const FEATURES_AR = [
  { icon: "bolt", title: "سرعة فائقة", desc: "صفحات تفتح بسرعة وتحافظ على زوّارك." },
  { icon: "monitor", title: "متجاوب لكل الأجهزة", desc: "يظهر بشكل مرتب على الجوال والتابلت والكمبيوتر." },
  { icon: "award", title: "يعكس هويتك", desc: "تصميم احترافي بألوان نشاطك وشعاره، يعرّف بك كما تحب أن يراك عملاؤك." },
  { icon: "search", title: "تهيئة SEO", desc: "أساسات قوية لظهور موقعك في نتائج البحث." },
  { icon: "chart", title: "استضافة عالمية مجانية", desc: "موقعك مستضاف مجاناً على استضافة عالمية سريعة وآمنة." },
  { icon: "shield", title: "3 تعديلات بعد التسليم", desc: "ثلاث جولات تعديل بعد التسليم، وتحديثات أمنية مستمرة. الميزات الجديدة تتسعّر بشكل منفصل." },
];

export const FEATURES_EN = [
  { title: "Blazing-fast speed", desc: "Pages load quickly and keep your visitors." },
  { title: "Responsive on every device", desc: "Looks right on phones, tablets and computers." },
  { title: "Reflects your identity", desc: "A professional design in your brand colors and logo that presents you the way you want customers to see you." },
  { title: "SEO setup", desc: "Strong foundations for showing up in search results." },
  { title: "Free global hosting", desc: "Your site is hosted free on fast, secure global hosting." },
  { title: "3 revisions after delivery", desc: "Three revision rounds after delivery, plus continuous security updates. New features are quoted separately." },
];

// «ماذا ستحصل عليه» ست بطاقات ثابتة الترتيب (العربي والإنجليزي متطابقان بالترتيب).
// البطاقات المكررة القديمة (تحليلات جوجل، أمان وتحديثات، دعم وإصلاح أعطال، تسليم سريع) تُدمج في هذه الست.
const FEATURE_TITLE_ALIASES = {
  "متجاوب مع كل الأجهزة": "متجاوب لكل الأجهزة",
  "Responsive on all devices": "Responsive on every device",
};

// قسم «عقود موثّقة»: ست بطاقات قديمة تُختصر إلى أربع
const TRUST_DROP = ["موافقة إلكترونية وبصمة رقمية", "وضوح من البداية للنهاية", "Electronic approval and a digital fingerprint", "Clear from start to finish"];
const TRUST_FIRST = {
  "عرض سعر وعقد رسمي لكل مشروع": "عرض وعقد برقم رسمي على hassandev.sa، توافق عليه من جوالك فيُقفل ببصمة رقمية ولا يتغيّر بعدها سعر ولا بند.",
  "An official quote and contract for every project": "A numbered quote and contract on hassandev.sa that you approve from your phone, then it is locked with a digital fingerprint so no price or clause can change.",
};
function alignTrust(trust) {
  if (!trust || typeof trust !== "object" || !Array.isArray(trust.points)) return trust;
  const titles = trust.points.map((p) => String(p?.title || "").trim());
  if (!titles.some((t) => TRUST_DROP.includes(t))) return trust;
  const points = trust.points
    .filter((p) => !TRUST_DROP.includes(String(p?.title || "").trim()))
    .map((p) => (TRUST_FIRST[String(p?.title || "").trim()] ? { ...p, desc: TRUST_FIRST[String(p.title).trim()] } : p));
  return { ...trust, points };
}

// نص التواصل القديم («٢٤ ساعة») يُستبدل بالنص المختصر
const OLD_AVAILABILITY = /٢٤ ساعة على مدار الأسبوع|24 ساعة على مدار الأسبوع|we reply 24\/7/i;
function alignContact(contact, en) {
  if (!contact || typeof contact !== "object" || !OLD_AVAILABILITY.test(String(contact.availability || ""))) return contact;
  return { ...contact, availability: en ? "We reply every day of the week." : "نرد عليك طوال أيام الأسبوع." };
}

// وصف الباقات السابق (المتجر فقط)، يُستبدل بالجديد في المحتوى المحفوظ
const STORE_ONLY_SUB_AR = "الاشتراك هو الخيار الذي نوصي به. الأسعار نطاقات بالريال السعودي، وتُثبَّت في عرض السعر حسب حجم المتجر.";
const STORE_ONLY_SUB_EN = "The subscription is the option we recommend. Prices are ranges in Saudi riyals and are fixed in the quote according to the size of the store.";

export const TITLES_AR = {
  packages: "باقات {المواقع التعريفية}",
  packagesSub: "باقتان فقط: موقع تعريفي عربي بـ 16,900 ريال، أو عربي وإنجليزي بـ 27,900 ريال، وكلتاهما مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.",
  addons: "خدمات {إضافية}",
  addonsSub: "خدمات منفصلة عن الباقات، تضيفها لموقعك عند الحاجة.",
};

export const TITLES_EN = {
  packages: "Introductory website {packages}",
  packagesSub: "Two packages only: an Arabic website for 16,900 SAR, or Arabic and English for 27,900 SAR, both with free global hosting and 3 revisions after delivery.",
  addons: "{Add-on} services",
  addonsSub: "Services separate from the packages, added to your site when you need them.",
};

export const NOTE_AR =
  "باقتان للموقع التعريفي تُدفعان مرة واحدة، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم. الخدمات الإضافية والميزات الجديدة تتسعّر بشكل منفصل.";

export const NOTE_EN =
  "Two introductory website packages paid once, with free global hosting and 3 revisions after delivery. Add-ons and new features are quoted separately.";

export const ORIGINAL_TERMS_AR = `الخدمة المعروضة هي تصميم المواقع التعريفية فقط، في باقتين تُدفعان مرة واحدة:
موقع تعريفي عربي فقط: 16,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.
موقع تعريفي عربي وإنجليزي: 27,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.
الخدمات الإضافية منفصلة عن الباقات: بريد إلكتروني رسمي داخل لوحة التحكم 12,000 ريال، واستضافة محلية ودومين سعودي 12,000 ريال، ولوحة تحكم للموقع 14,000 ريال. المحتوى والهوية: جزئي فقط.
مدة التسليم تقريبية وتبدأ بعد تأكيد المتطلبات ودفع المبلغ المتفق عليه.`;

export const ORIGINAL_TERMS_EN = `The service offered is introductory website design only, in two packages paid once:
Arabic-only introductory website: 16,900 SAR, with free global hosting and 3 revisions after delivery.
Arabic and English introductory website: 27,900 SAR, with free global hosting and 3 revisions after delivery.
Add-ons are separate from the packages: official email inside the dashboard 12,000 SAR, local hosting and a Saudi domain 12,000 SAR, and a site dashboard 14,000 SAR. Content and identity: partial only.
Delivery time is approximate and starts after the requirements are confirmed and the agreed amount is paid.`;

// يُبقي نص الصفحة الذي يرتب في البحث، ويضيف النطاق الحالي تحته إن لم يكن موجوداً.
export function withRankedTerms(body, original, extra) {
  let text = String(body || "").trim();
  const origin = String(original || "").trim();
  const lead = origin.split("\n")[0];
  if (lead && !text.includes(lead)) text = text ? `${origin}\n\n${text}` : origin;
  const extraLead = String(extra || "").trim().split("\n")[0];
  if (extraLead && !text.includes(extraLead)) text = text ? `${text}\n\n${extra}` : extra;
  return text;
}

export const TERMS_AR = `التعديل يعني تغيير محتوى موجود (النصوص أو الألوان أو الترتيب أو الصور)، ولا يشمل إضافة ميزات جديدة. أي ميزة جديدة تتسعّر بشكل منفصل.
التسليم سريع ويتوقف على تسليم المحتوى في وقته. مدة التسليم لكل مشروع مكتوبة في عرض السعر والعقد.`;

export const TERMS_EN = `A revision means changing existing content (text, colors, order or images), not adding new features. Any new feature is quoted separately.
Delivery is fast and depends on the content arriving on time. The delivery time for each project is written in its quote and contract.`;

// سطر الدفع يحيل إلى جدول الدفعات في الوثيقة (lib/quote-defaults.js يبني الجدول)
export const PAYMENT_TERM_AR = "الدفعات حسب جدول الدفعات في هذه الوثيقة، بالتحويل البنكي على الحساب الموضح فيها فقط.";

export const QUOTE_TERMS_AR = [
  PAYMENT_TERM_AR,
  "مدة التنفيذ تتوقف على تسليم المحتوى في وقته، ولا يُوعد بعدد أيام ثابت.",
  "الموقع التعريفي يُدفع مرة واحدة بدون اشتراكات، ويشمل استضافة عالمية مجانية و3 تعديلات بعد التسليم. الخدمات الإضافية تتسعّر بشكل منفصل.",
  "إصلاح الأعطال في ما تم تسليمه داخل الدعم. الميزات الجديدة تتسعّر بشكل منفصل.",
  "المحتوى والبيانات وملكية النطاق تعود للعميل بالكامل.",
];

const QUOTE_TERM_REPLACEMENTS = [
  [
    "لا يشمل العرض رسوم النطاق والاستضافة ولا عمولات بوابات الدفع ما لم يُذكر خلاف ذلك.",
    "الموقع التعريفي يُدفع مرة واحدة بدون اشتراكات، ويشمل استضافة عالمية مجانية و3 تعديلات بعد التسليم. الخدمات الإضافية تتسعّر بشكل منفصل.",
  ],
  ["الاشتراك الشهري يشمل الاستضافة والدعم والنسخ الاحتياطي والتحديثات. النطاق وعمولات بوابات الدفع على العميل ما لم يُذكر في العرض.", "الموقع التعريفي يُدفع مرة واحدة بدون اشتراكات، ويشمل استضافة عالمية مجانية و3 تعديلات بعد التسليم. الخدمات الإضافية تتسعّر بشكل منفصل."],
  ["الدفع: 50% عند التعاقد، و50% عند التسليم والإطلاق.", PAYMENT_TERM_AR],
  ["الدفع في الاشتراك: رسوم التجهيز عند التعاقد، ثم الاشتراك الشهري. في الشراء: 50% عند التعاقد و50% عند التسليم.", PAYMENT_TERM_AR],
  // تعليمات لصاحب الموقع كانت تظهر للعميل
  ["الأرقام في البنود بداية النطاق المنشور، وتُعدَّل داخل النطاق قبل إرسال العرض.", ""],
];

export const ADVANCED_AR = {
  title: "مزايا {متقدمة}",
  lead: "هذه مزايا باقات المتجر الإلكتروني (من 8,500 ريال)، وما يشمله كل مستوى في جدول المقارنة بصفحة الباقات.",
  groups: [
    {
      icon: "monitor",
      title: "واجهة المتجر",
      items: [
        "عربي وإنجليزي",
        "خيارات المنتج بسعر ومخزون لكل خيار، مع عينات لون حقيقية",
        "بحث وتصفية",
        "منتجات مقترحة",
        "دخول بكلمة المرور أو رمز OTP أو حساب Google",
        "زر واتساب يتواصل به عملاؤك معك",
        "تتبع الطلب: أين وصل ومن معه",
        "جاهز لمحركات البحث",
      ],
    },
    {
      icon: "gear",
      title: "لوحة التاجر",
      items: [
        "المخزون مع تعديل جماعي ومستودعات متعددة",
        "الطلبات والمرتجعات",
        "تتبع حي لحالة الطلب وموقعه",
        "تذكير بالسلة المتروكة",
        "التسويق: كوبونات، خصومات تلقائية، عروض موسمية، بطاقات هدايا، تسويق بالعمولة، شرائح العملاء، وطلبات متكررة",
        "المحتوى: بنرات سطح المكتب والجوال مع أداة قص، وصفحات، ومدونة، وتقييمات",
        "صلاحيات للموظفين مع سجل النشاط",
        "تحليلات، وزوار الآن، وتنبيهات داخل اللوحة، وقوالب بريد",
        "بوابات الدفع: ميسر، تابي، تمارا، مصرف الراجحي، والدفع عند الاستلام",
        "الشحن: أرامكس، سمسا، أوتو، طرود، والبريد السعودي",
        "فاتورة زاتكا مع رمز QR",
        "الشعار والألوان والثيم، ونسخ احتياطي",
      ],
    },
    {
      icon: "box",
      title: "الاستيراد",
      items: [
        "من سلة أو زد أو شوبيفاي أو ملف Excel",
        "استخراج المقاس واللون من اسم المنتج",
        "فصل النص العربي عن الإنجليزي",
        "تصنيف تلقائي للمنتجات",
      ],
    },
    {
      icon: "phone",
      title: "التطبيقات",
      items: [
        "تطبيق iOS وAndroid بهوية المتجر: تصفح، سلة، إتمام الطلب، والطلبات",
        "تتبع الطلب من التطبيق: أين وصل ومن معه",
        "إشعارات الدفع تصل مع التطبيقين عند التسليم",
        "تنبيه التاجر بالطلب داخل لوحة الطلبات",
        "النشر يعتمد على مراجعة App Store وGoogle Play، وغالباً من أسبوع إلى أسبوعين، وبحسابات المطوّر الخاصة بالعميل (رسوم Apple السنوية ورسوم Google لمرة واحدة)",
      ],
    },
  ],
};

export const ADVANCED_EN = {
  title: "Advanced {features}",
  lead: "These are the online store package features (from 8,500 SAR); what each level includes is in the comparison table on the packages page.",
  groups: [
    {
      icon: "monitor",
      title: "Storefront",
      items: [
        "Arabic and English",
        "Product variants with a price and stock for each variant, and real color swatches",
        "Search and filters",
        "Recommendations",
        "Sign-in with a password, an OTP or Google",
        "WhatsApp button your customers use to reach you",
        "Order tracking: where the order is and who has it",
        "SEO-ready",
      ],
    },
    {
      icon: "gear",
      title: "Merchant dashboard",
      items: [
        "Inventory with bulk edit and multiple warehouses",
        "Orders and returns",
        "Live order status and location tracking",
        "Abandoned-cart reminders",
        "Marketing: coupons, automatic discounts, seasonal offers, gift cards, affiliates, customer segments and recurring orders",
        "Content: desktop and mobile banners with a crop tool, pages, a blog and reviews",
        "Staff roles with an activity log",
        "Analytics, live visitors, in-dashboard alerts and email templates",
        "Payment gateways: Moyasar, Tabby, Tamara, Al Rajhi and cash on delivery",
        "Shipping: Aramex, SMSA, OTO, Torod and Saudi Post",
        "ZATCA e-invoice with a QR code",
        "Logo, colors and theme, plus backups",
      ],
    },
    {
      icon: "box",
      title: "Import",
      items: [
        "From Salla, Zid, Shopify or an Excel file",
        "Size and color extracted from the product name",
        "Arabic and English text split apart",
        "Automatic product categories",
      ],
    },
    {
      icon: "phone",
      title: "Apps",
      items: [
        "Branded iOS and Android apps: browsing, cart, checkout and orders",
        "In-app order tracking: where the order is and who has it",
        "Push notifications included with both apps at delivery",
        "Merchant order alerts inside the orders dashboard",
        "Publishing depends on App Store and Google Play review, usually about one to two weeks, on the client's developer accounts (Apple's annual fee and Google's one-time fee)",
      ],
    },
  ],
};

export function offerJsonLd(url) {
  return {
    "@type": "Product",
    name: "تصميم موقع تعريفي",
    description: OFFER_DESC_AR,
    brand: { "@type": "Brand", name: "المطور حسن" },
    offers: [
      { "@type": "Offer", name: "موقع تعريفي عربي فقط", price: "16900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "موقع تعريفي عربي وإنجليزي", price: "27900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
    ],
  };
}

const PREV_PACKAGES_SUB_AR = "باقات واضحة لكل خدمة بدون اشتراكات: الموقع التعريفي يبدأ من 4,900 ريال، والمتجر الإلكتروني يبدأ من 8,500 ريال، والموقع الخدمي مع تطبيقي iOS وAndroid يبدأ من 10,900 ريال. وأنظمة إدارة مكتب محاماة أو أملاك من 7,900 ريال. الدفع مرة واحدة مع دومين واستضافة ودعم فني مجاناً لسنة، وجدول المقارنة في صفحة الباقات. وبرنامج المحاسب المحترف بـ 39 ريال شهرياً أو 390 ريال سنوياً مع تجربة مجانية 7 أيام.";
const PREV_PACKAGES_SUB_EN = "Clear packages for each service, no subscriptions: a business website starts from 4,900 SAR, an online store from 8,500 SAR, and a service website with iOS and Android apps from 10,900 SAR. A law office or property management system starts from 7,900 SAR. You pay once, with a free domain, hosting and support for a year, and the comparison table is on the packages page. The Professional Accountant software is 39 SAR a month or 390 SAR a year with a 7-day free trial.";
const PREV_PACKAGES_SUB_COMPANY_AR = "باقات واضحة لكل خدمة بدون اشتراكات: الموقع التعريفي يبدأ من 4,900 ريال، وباقة الشركات بـ 32,000 ريال سنوياً، والمتجر الإلكتروني يبدأ من 8,500 ريال، والموقع الخدمي مع تطبيقي iOS وAndroid يبدأ من 10,900 ريال. وأنظمة إدارة مكتب محاماة أو أملاك من 7,900 ريال. الدفع مرة واحدة مع دومين واستضافة ودعم فني مجاناً لسنة، وجدول المقارنة في صفحة الباقات. وبرنامج المحاسب المحترف بـ 39 ريال شهرياً أو 390 ريال سنوياً مع تجربة مجانية 7 أيام.";
const PREV_PACKAGES_SUB_COMPANY_EN = "Clear packages for each service, no subscriptions: a business website starts from 4,900 SAR, the Company package is 32,000 SAR a year, an online store from 8,500 SAR, and a service website with iOS and Android apps from 10,900 SAR. A law office or property management system starts from 7,900 SAR. You pay once, with a free domain, hosting and support for a year, and the comparison table is on the packages page. The Professional Accountant software is 39 SAR a month or 390 SAR a year with a 7-day free trial.";
const RETIRED_PRODUCT = /المحاسب المحترف|Professional Accountant|Almohaseb Pro|almohasebpro/i;

const TITLE_FIELDS_AR = {
  packagesSub: [STORE_ONLY_SUB_AR, PREV_PACKAGES_SUB_AR, PREV_PACKAGES_SUB_COMPANY_AR],
  addons: ["ما زال {قريباً}"],
  addonsSub: ["هذه البنود ليست مفعّلة على حسابات حقيقية، ولا تُعرض كخدمة تعمل اليوم."],
};

const TITLE_FIELDS_EN = {
  packagesSub: [STORE_ONLY_SUB_EN, PREV_PACKAGES_SUB_EN, PREV_PACKAGES_SUB_COMPANY_EN],
  addons: ["Still {coming soon}"],
  addonsSub: ["These items are not live on real accounts, and they are not presented as a service you can use today."],
};

const LEGACY_TERMS_AR = /الخدمة المعروضة هي تصميم موقع تعريفي/;
const LEGACY_PRICE = /(?<![\d,٬])(?:449|299|5[,٬]?400|11[,٬]?000|2[,٬]?300|3[,٬]?900|4[,٬]?800|11[,٬]?300|1[,٬]?700)(?![\d,٬])|1[,٬\s]?100|1[,٬\s]?500|200 ريال للسنة|200 SAR|7[,٬\s]?200\s*(?:ريال\s*)?(?:\/\s*)?سنوي|باقة المتجر الكبير|large store package|مجاناً داخل|included free/i;

// لا تُستبدل جمل الصفحات التي ترتب في البحث. النطاق الحالي يُضاف تحتها.
const PHRASES = [];

export function rewriteLegacyCopy(value) {
  if (typeof value !== "string" || !value) return value;
  let text = value;
  for (const [re, to] of PHRASES) text = text.replace(re, to);
  return text.replace(/\n{3,}/g, "\n\n").trim();
}

function clonePackages(list) {
  return list.map((p) => ({
    ...p,
    features: [...(p.features || [])],
    tiers: (p.tiers || []).map((t) => ({ ...t })),
  }));
}

// البطاقتان المدموجتان تأخذان النص الجديد دائماً
const MERGED_FEATURES = ["تحليلات الزوار", "دعم وتحديثات لسنة", "Visitor analytics", "Support and updates for a year"];

function alignFeatures(list, en) {
  const fresh = en ? FEATURES_EN : FEATURES_AR;
  const stored = Array.isArray(list) ? list.filter((f) => f && typeof f === "object") : [];
  return fresh.map((f) => {
    const hit = stored.find((x) => {
      const t = String(x.title || "").trim();
      return (FEATURE_TITLE_ALIASES[t] || t) === f.title;
    });
    // الوصف المحفوظ يبقى ما لم يذكر اشتراكات أو صيانة قديمة
    const keep = hit && !MERGED_FEATURES.includes(f.title) && String(hit.desc || "").trim() && !/اشتراك|ubscri|شهر|month|صيانة|maintenance/i.test(String(hit.desc));
    return { ...f, ...(hit?.icon ? { icon: hit.icon } : {}), ...(keep ? { desc: hit.desc } : {}) };
  });
}

function alignTitles(titles, en) {
  const base = { ...(en ? TITLES_EN : TITLES_AR), ...(titles && typeof titles === "object" ? titles : {}) };
  const known = en ? TITLE_FIELDS_EN : TITLE_FIELDS_AR;
  const fresh = en ? TITLES_EN : TITLES_AR;
  for (const [key, olds] of Object.entries(known)) {
    const current = String(base[key] || "");
    if (olds.includes(current.trim()) || LEGACY_PRICE.test(current) || (key === "packagesSub" && (!current.trim() || RETIRED_PRODUCT.test(current)))) base[key] = fresh[key];
  }
  if (!base.packages) base.packages = fresh.packages;
  return base;
}

function alignGallery(list) {
  return list;
}

function alignLegal(legal) {
  if (!legal || typeof legal !== "object") return legal;
  const terms = legal.terms && typeof legal.terms === "object" ? { ...legal.terms } : null;
  if (!terms) return legal;
  terms.body = `${ORIGINAL_TERMS_AR}\n\n${TERMS_AR}`;
  return { ...legal, terms };
}

function alignQuoteTerms(list) {
  const src = (Array.isArray(list) ? list : []).map((line) => {
    const text = rewriteLegacyCopy(String(line || ""));
    // NFC: نفس الحروف قد تُخزَّن بترتيب تشكيل مختلف (الشدة والضمة)
    const same = (a, b) => a.normalize("NFC") === b.normalize("NFC");
    const hit = QUOTE_TERM_REPLACEMENTS.find(([old]) => same(old, String(line || "").trim()) || same(old, text));
    return hit ? hit[1] : text;
  }).filter(Boolean);
  for (const line of QUOTE_TERMS_AR) if (!src.includes(line)) src.push(line);
  return src;
}

// يستبدل أسعار المتجر القديمة عند القراءة حتى لا يبقى 1,100 أو 1,500 أو «مجاناً» في المحتوى المحفوظ.
const OLD_OFFER_PRICE = /(?<![\d,])(?:150|850|7[,٬]?200)(?![\d,])|(?<![\d,٬])(?:1[,٬]?500|2[,٬]?300|3[,٬]?900|4[,٬]?800|11[,٬]?300|1[,٬]?700)(?![\d,٬])|باقة واحدة|one package|ديسمبر|December/;

// وصف البحث المحفوظ بأسعار قديمة يأخذ الوصف الحالي
function alignSeo(seo, desc) {
  if (!seo || typeof seo !== "object") return seo;
  return OLD_OFFER_PRICE.test(String(seo.description || "")) ? { ...seo, description: desc } : seo;
}

export function alignCommercialContent(content) {
  if (!content || typeof content !== "object") return content;
  const en = content.en && typeof content.en === "object" ? { ...content.en } : null;
  const next = {
    ...content,
    packages: clonePackages(PACKAGES_AR),
    addons: ADDONS_AR.map((a) => ({ ...a })),
    features: alignFeatures(content.features, false),
    titles: alignTitles(content.titles, false),
    trust: alignTrust(content.trust),
    contact: alignContact(content.contact, false),
    gallery: alignGallery(content.gallery, false),
    legal: alignLegal(content.legal),
    ...(content.seo ? { seo: alignSeo(content.seo, HOME_DESC_AR) } : {}),
  };
  if (next.contracts && typeof next.contracts === "object") {
    next.contracts = { ...next.contracts, quoteTerms: alignQuoteTerms(next.contracts.quoteTerms) };
  }
  if (en) {
    const enLegal = en.legal && typeof en.legal === "object" ? { ...en.legal } : null;
    if (enLegal?.terms) {
      enLegal.terms = { ...enLegal.terms, body: `${ORIGINAL_TERMS_EN}\n\n${TERMS_EN}` };
    }
    next.en = {
      ...en,
      packages: clonePackages(PACKAGES_EN),
      addons: ADDONS_EN.map((a) => ({ ...a })),
      features: alignFeatures(en.features, true),
      titles: alignTitles(en.titles, true),
      trust: alignTrust(en.trust),
      contact: alignContact(en.contact, true),
      gallery: alignGallery(en.gallery, true),
      ...(en.seo ? { seo: alignSeo(en.seo, HOME_DESC_EN) } : {}),
      ...(enLegal ? { legal: enLegal } : {}),
    };
  }
  return next;
}

export function rewriteStoredPage(page) {
  if (!page || typeof page !== "object") return page;
  const isTerms = page.slug === "terms" || LEGACY_TERMS_AR.test(page.body || "") || String(page.body || "").includes("المنصة متجر إلكتروني مستقل");
  if (!isTerms) return page;
  const body = `${ORIGINAL_TERMS_AR}\n\n${TERMS_AR}`;
  const en = page.en && typeof page.en === "object"
    ? { ...page.en, body: `${ORIGINAL_TERMS_EN}\n\n${TERMS_EN}` }
    : page.en;
  return { ...page, body, ...(en ? { en } : {}) };
}
