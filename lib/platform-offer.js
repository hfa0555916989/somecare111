// نموذج أسعار منصة المتجر المستقلة. المصدر الوحيد للأرقام الظاهرة للزائر.
// لا توجد اشتراكات. الموقع التعريفي 4,900 / 7,900 / 10,900، والمتجر 8,500 / 16,500 / 22,500،
// والموقع الخدمي مع التطبيق 10,900 / 14,900 / تبدأ من 19,900، والأنظمة 7,900 / 12,500 / 17,300. التفاصيل في service-packages.js.
// بوابات الدفع والشحن وفاتورة زاتكا جزء من المنصة.
// لا يُدّعى نظام محاسبي ولا توليد بنرات بالذكاء الاصطناعي ولا استيراد بالذكاء الاصطناعي.

import { HOME_DESC_AR, HOME_DESC_EN } from "./home-landing.js";

export const STORE_PRICE = 8500;
export const WEBSITE_PRICE = 4900;

export const PURCHASE_NAME = "شراء المتجر";
export const PURCHASE_NAME_EN = "Store purchase";
// أسماء قديمة تُستخدم في أماكن أخرى، وتشير الآن إلى الشراء
export const SUBSCRIPTION_NAME = PURCHASE_NAME;
export const SUBSCRIPTION_NAME_EN = PURCHASE_NAME_EN;

export const WA_TEXT = "السلام عليكم، أبغى أستفسر عن باقات المتجر الإلكتروني";

export const OFFER_DESC_AR =
  "متجرك الإلكتروني يبدأ من 8,500 ريال شراءً لمرة واحدة بدون اشتراكات: ربط بوابات الدفع وشركات الشحن، واستضافة مجانية لمدة سنة، ودعم فني مجاني لمدة سنة، ودومين مجاني. والمواقع التعريفية تبدأ من 4,900 ريال، والموقع الخدمي مع التطبيق يبدأ من 10,900 ريال.";

export const OFFER_DESC_EN =
  "Your online store starts from 8,500 SAR, a one-time purchase with no subscriptions: payment gateway and shipping carrier integration, free hosting for one year, free technical support for one year, and a free domain. Business websites start from 4,900 SAR, and a service website with apps starts from 10,900 SAR.";

const FAST_AR = "تسليم سريع، والموعد يتوقف على تسليمك للمحتوى في وقته";
const FAST_EN = "Fast delivery, and the date depends on you providing the content on time";
const BUG_AR = "الدعم الفني يشمل إصلاح الأعطال. الميزات الجديدة تتسعّر بشكل منفصل";
const BUG_EN = "Technical support covers bug fixes. A new feature request is quoted and paid separately";
const ACCOUNTS_AR = "نشر التطبيق على App Store وGoogle Play يعتمد على مراجعة المتجر، وغالباً من أسبوع إلى أسبوعين، ويحتاج حسابات المطوّر الخاصة بالعميل (رسوم Apple السنوية ورسوم Google لمرة واحدة)";
const ACCOUNTS_EN = "Publishing on the App Store and Google Play depends on store review, usually about one to two weeks, and needs the client's own developer accounts (Apple's annual fee and Google's one-time fee)";

export const PURCHASE_FEATURES_AR = [
  "شراء لمرة واحدة بدون أي اشتراك",
  "نسخة مستقلة من المنصة بكل المزايا الحالية",
  "ربط بوابات الدفع وشركات الشحن",
  "ثلاث باقات تبدأ من 8,500 ريال، وجدول المقارنة في صفحة الباقات",
  "استضافة مجانية لمدة سنة",
  "دعم فني مجاني لمدة سنة",
  "دومين مجاني",
  "الهوية واستيراد المنتجات وتدريبك على لوحة التحكم",
  FAST_AR,
  BUG_AR,
];

export const PURCHASE_FEATURES_EN = [
  "One-time purchase with no subscription",
  "Your own independent instance with every current feature",
  "Payment gateway and shipping carrier integration",
  "Three packages starting from 8,500 SAR, compared side by side on the packages page",
  "Free hosting for one year",
  "Free technical support for one year",
  "Free domain",
  "Branding, product import, and training on the dashboard",
  FAST_EN,
  BUG_EN,
];
export const SUBSCRIPTION_FEATURES_AR = PURCHASE_FEATURES_AR;
export const SUBSCRIPTION_FEATURES_EN = PURCHASE_FEATURES_EN;

export const STORE_PACKAGES_AR = [
  {
    label: "شراء بدون اشتراكات",
    icon: "store",
    name: "المتجر الإلكتروني",
    pricePrefix: "يبدأ من",
    price: "8,500",
    unit: "ريال مرة واحدة",
    desc: "متجر إلكتروني جاهز باسمك، تشتريه مرة واحدة بدون اشتراكات، مع الربط بالدفع والشحن واستضافة ودعم فني لسنة ودومين مجاني.",
    features: PURCHASE_FEATURES_AR,
    tiers: [
      { label: "المتجر الإلكتروني (3 باقات)", price: "يبدأ من 8,500", unit: "ريال مرة واحدة" },
      { label: "الاستضافة", price: "سنة", unit: "مجاناً" },
      { label: "الدعم الفني", price: "سنة", unit: "مجاناً" },
      { label: "الدومين", price: "مجاني", unit: "" },
    ],
    image: "",
    featured: true,
  },
];

const AFTER_AR = () => "بعد التسليم: دعم فني مجاني لإصلاح الأعطال، وأي تطوير لاحق بعرض سعر منفصل";
const AFTER_EN = () => "After delivery: free bug-fix support, and any later work is quoted separately";

export const PROJECT_PACKAGES_AR = [
  {
    label: "مواقع تعريفية",
    icon: "monitor",
    name: "موقع تعريفي",
    pricePrefix: "يبدأ من",
    price: "4,900",
    unit: "ريال",
    desc: "موقع تعريفي احترافي لنشاطك أو شركتك في ثلاث باقات، بسعر ثابت يُدفع مرة واحدة.",
    features: ["تصميم احترافي متجاوب لكل الأجهزة", "لوحة تحكم مع إحصائيات لمراقبة الزوار", "استضافة مجانية لمدة سنة", "دعم فني مجاني لمدة سنة", "دومين مجاني", "تهيئة SEO", "زر واتساب ونموذج تواصل", "سعر ثابت مرة واحدة بدون اشتراك", FAST_AR],
    oneTime: true,
    image: "",
    featured: false,
  },
  {
    label: "مواقع خدمية وتطبيقات",
    icon: "phone",
    name: "موقع خدمي + تطبيق iOS وAndroid",
    pricePrefix: "يبدأ من",
    price: "10,900",
    unit: "ريال مرة واحدة",
    desc: "موقع لاستقبال الطلبات أو الحجوزات مع تطبيقي iOS وAndroid ولوحة تحكم، بسعر ثابت يُدفع مرة واحدة.",
    features: ["موقع خدمي لاستقبال الطلبات أو الحجوزات", "تطبيقان iOS وAndroid للعملاء", "لوحة تحكم لإدارة الطلبات والمحتوى", "حسابات العملاء وإدارة الطلبات", "سعر ثابت مرة واحدة بدون اشتراك", AFTER_AR(), FAST_AR, ACCOUNTS_AR],
    oneTime: true,
    image: "",
    featured: false,
  },
  {
    label: "أنظمة إدارة الأعمال",
    icon: "gear",
    name: "نظام إدارة مكتب محاماة أو أملاك",
    pricePrefix: "يبدأ من",
    price: "7,900",
    unit: "ريال",
    desc: "نظام لإدارة مكتب محاماة أو أملاك بلوحة تحكم، في ثلاث باقات.",
    features: ["نظام لنشاط واحد بلوحة تحكم وملف موحّد لكل قضية أو عقار", "استضافة لمدة سنة", "دعم فني لمدة سنة", "دومين لمدة سنة", AFTER_AR(), FAST_AR],
    oneTime: true,
    image: "",
    featured: false,
  },
  {
    label: "برامج المحاسبة",
    icon: "chart",
    name: "المحاسب المحترف",
    pricePrefix: "",
    price: "39",
    unit: "ريال شهرياً أو 390 ريال سنوياً",
    desc: "برنامج محاسبة سحابي: فواتير ضريبية برمز QR، ومخازن، ونقاط بيع، ورواتب في نظام واحد.",
    features: ["تجربة مجانية 7 أيام بدون بطاقة", "محاسبة كاملة بالقيد المزدوج وشجرة حسابات جاهزة", "فواتير ضريبية ومبسطة برمز QR", "المخزون ونقاط البيع بالباركود", "واجهة عربية وإنجليزية"],
    workId: "almohasebpro",
    url: "https://almohasebpro.com",
    image: "",
    featured: false,
  },
];

export const PROJECT_PACKAGES_EN = [
  {
    label: "Business websites",
    name: "Business website",
    pricePrefix: "From",
    desc: "A professional website for your business or company in three packages, at a fixed one-time price.",
    features: ["Professional responsive design for every device", "Control panel with visitor statistics", "Free hosting for one year", "Free technical support for one year", "Free domain", "SEO setup", "WhatsApp button and contact form", "Fixed one-time price, no subscription", FAST_EN],
  },
  {
    label: "Service websites and apps",
    name: "Service website + iOS and Android apps",
    pricePrefix: "From",
    desc: "A website for orders or bookings with iOS and Android apps and a dashboard, at a fixed one-time price.",
    features: ["Service website for orders or bookings", "iOS and Android customer apps", "Dashboard to manage orders and content", "Customer accounts and order management", "Fixed one-time price, no subscription", AFTER_EN(), FAST_EN, ACCOUNTS_EN],
  },
  {
    label: "Business management systems",
    name: "Law office or property management system",
    unit: "SAR",
    desc: "A management system for a law office or a property business, with a control panel, in three packages.",
    features: ["One system for one business, with a control panel and a single file for each case or property", "Hosting for one year", "Technical support for one year", "Domain for one year", AFTER_EN(), FAST_EN],
  },
  {
    label: "Accounting software",
    name: "Professional Accountant",
    unit: "SAR / month or 390 SAR / year",
    desc: "Cloud accounting software: tax invoices with a QR code, stock, point of sale and payroll in one system.",
    features: ["7-day free trial, no card needed", "Full double-entry accounting with a ready chart of accounts", "Tax and simplified invoices with a QR code", "Stock and barcode point of sale", "Arabic and English interface"],
  },
];

export const STORE_PACKAGES_EN = [
  {
    label: "One-time purchase, no subscriptions",
    name: "Online store",
    pricePrefix: "From",
    unit: "SAR one-time",
    desc: "A ready online store in your name, bought once with no subscriptions, with payment and shipping integration, a year of hosting and support, and a free domain.",
    features: PURCHASE_FEATURES_EN,
    tiers: [
      { label: "Online store (3 packages)", price: "From 8,500", unit: "SAR one-time" },
      { label: "Hosting", price: "1 year", unit: "free" },
      { label: "Technical support", price: "1 year", unit: "free" },
      { label: "Domain", price: "Free", unit: "" },
    ],
  },
]

// باقات المتجر أولاً، ثم المواقع والتطبيقات الخدمية (الترتيب نفسه في العربي والإنجليزي)
export const PACKAGES_AR = [...STORE_PACKAGES_AR, ...PROJECT_PACKAGES_AR];
export const PACKAGES_EN = [...STORE_PACKAGES_EN, ...PROJECT_PACKAGES_EN];

export const ADDONS_AR = [
  {
    icon: "card",
    title: "بوابات الدفع",
    desc: "ميسر، تابي، تمارا، مصرف الراجحي، والدفع عند الاستلام.",
    price: "ضمن التجهيز",
  },
  {
    icon: "truck",
    title: "شركات الشحن",
    desc: "أرامكس، سمسا، أوتو، طرود، والبريد السعودي.",
    price: "ضمن التجهيز",
  },
  {
    icon: "award",
    title: "فاتورة زاتكا",
    desc: "فاتورة إلكترونية مع رمز QR.",
    price: "ضمن المنصة",
  },
  {
    icon: "phone",
    title: "استضافة ودعم فني",
    desc: "استضافة مجانية ودعم فني مجاني لمدة سنة كاملة مع المتجر.",
    price: "سنة مجاناً",
  },
  {
    icon: "bell",
    title: "الدومين",
    desc: "دومين باسم متجرك مع شهادة SSL.",
    price: "مجاني",
  },
  {
    icon: "headset",
    title: "بدون اشتراكات",
    desc: "تدفع مرة واحدة فقط، والمتجر في ثلاث باقات تبدأ من 8,500 ريال. الميزات الجديدة بعد التسليم تتسعّر بشكل منفصل.",
    price: "مرة واحدة",
  },
];

export const ADDONS_EN = [
  {
    title: "Payment gateways",
    desc: "Moyasar, Tabby, Tamara, Al Rajhi and cash on delivery.",
    price: "Included in setup",
  },
  {
    title: "Shipping carriers",
    desc: "Aramex, SMSA, OTO, Torod and Saudi Post.",
    price: "Included in setup",
  },
  {
    title: "ZATCA e-invoice",
    desc: "An e-invoice with a QR code.",
    price: "Included",
  },
  {
    title: "Hosting and support",
    desc: "Free hosting and free technical support for a full year with the store.",
    price: "1 year free",
  },
  {
    title: "Domain",
    desc: "A domain in your store's name with an SSL certificate.",
    price: "Free",
  },
  {
    title: "No subscriptions",
    desc: "You pay once, and the store comes in three packages starting from 8,500 SAR. New features after delivery are quoted separately.",
    price: "One-time",
  },
];

export const FEATURES_AR = [
  { icon: "bolt", title: "سرعة فائقة", desc: "صفحات تفتح بسرعة وتحافظ على زوّارك." },
  { icon: "monitor", title: "متجاوب لكل الأجهزة", desc: "يظهر بشكل مرتب على الجوال والتابلت والكمبيوتر." },
  { icon: "gear", title: "تحكم كامل بالمحتوى", desc: "تعدّل النصوص والصور والأسعار بنفسك بدون خبرة تقنية." },
  { icon: "search", title: "تهيئة SEO", desc: "أساسات قوية لظهور موقعك في نتائج البحث." },
  { icon: "chart", title: "تحليلات الزوار", desc: "من لوحة التحكم ترى الزيارات والزوار الحاليين، مع ربط تحليلات جوجل." },
  { icon: "shield", title: "دعم وتحديثات لسنة", desc: "دعم فني مجاني لسنة يشمل إصلاح الأعطال والتحديثات الأمنية. الميزات الجديدة تتسعّر بشكل منفصل." },
];

export const FEATURES_EN = [
  { title: "Blazing-fast speed", desc: "Pages load quickly and keep your visitors." },
  { title: "Responsive on every device", desc: "Looks right on phones, tablets and computers." },
  { title: "Full control of your content", desc: "Edit text, images and prices yourself, with no technical skills needed." },
  { title: "SEO setup", desc: "Strong foundations for showing up in search results." },
  { title: "Visitor analytics", desc: "See visits and who is on your site right now from the dashboard, with Google Analytics connected." },
  { title: "Support and updates for a year", desc: "Free technical support for a year, including bug fixes and security updates. New features are quoted separately." },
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
  packages: "الباقات {والأسعار}",
  packagesSub: "باقات واضحة لكل خدمة بدون اشتراكات: الموقع التعريفي يبدأ من 4,900 ريال، وباقة الشركات بـ 32,000 ريال سنوياً، والمتجر الإلكتروني يبدأ من 8,500 ريال، والموقع الخدمي مع تطبيقي iOS وAndroid يبدأ من 10,900 ريال. وأنظمة إدارة مكتب محاماة أو أملاك من 7,900 ريال. الدفع مرة واحدة مع دومين واستضافة ودعم فني مجاناً لسنة، وجدول المقارنة في صفحة الباقات. وبرنامج المحاسب المحترف بـ 39 ريال شهرياً أو 390 ريال سنوياً مع تجربة مجانية 7 أيام.",
  addons: "الدفع والشحن {والاستضافة}",
  addonsSub: "بوابات الدفع وشركات الشحن وفاتورة زاتكا جزء من المنصة، والاستضافة والدعم الفني لسنة والدومين مجاناً مع المتجر.",
};

export const TITLES_EN = {
  packages: "Packages {and pricing}",
  packagesSub: "Clear packages for each service, no subscriptions: a business website starts from 4,900 SAR, the Company package is 32,000 SAR a year, an online store from 8,500 SAR, and a service website with iOS and Android apps from 10,900 SAR. A law office or property management system starts from 7,900 SAR. You pay once, with a free domain, hosting and support for a year, and the comparison table is on the packages page. The Professional Accountant software is 39 SAR a month or 390 SAR a year with a 7-day free trial.",
  addons: "Payment, shipping {and hosting}",
  addonsSub: "Payment gateways, carriers and the ZATCA QR invoice are part of the platform, and a year of hosting and support plus the domain are free with the store.",
};

export const NOTE_AR =
  "كل عميل يأخذ نسخة مستقلة يشتريها مرة واحدة بدون اشتراكات. الاستضافة والدعم الفني مجاناً لمدة سنة، والدومين مجاني. الميزات الجديدة تتسعّر بشكل منفصل.";

export const NOTE_EN =
  "Each client gets an independent instance bought once, with no subscriptions. Hosting and technical support are free for one year, and the domain is free. A new feature is a separate quote.";

export const ORIGINAL_TERMS_AR = `المتجر الإلكتروني يبدأ من 8,500 ريال شراءً لمرة واحدة بدون اشتراكات، في ثلاث باقات: 8,500 و16,500 و22,500 ريال.
يشمل كل مزايا المنصة الحالية، وربط بوابات الدفع وشركات الشحن، واستضافة مجانية لمدة سنة، ودعماً فنياً مجانياً لمدة سنة، ودوميناً مجانياً.
الموقع التعريفي في ثلاث باقات: 4,900 و7,900 و10,900 ريال تُدفع مرة واحدة.
باقة الشركات: 32,000 ريال سنوياً، والدفع سنوي فقط بلا خيار شهري. لا تشمل الدومين ولا الاستضافة. الدومين والاستضافة المحلية والبريد الرسمي إضافة بـ 4,500 ريال سنوياً.
الموقع الخدمي مع تطبيقي iOS وAndroid: 10,900 و14,900 ريال تُدفع مرة واحدة، والباقة المتكاملة حسب المتطلبات.
أنظمة إدارة مكتب محاماة أو أملاك في ثلاث باقات: 7,900 و12,500 و17,300 ريال، وتشمل الاستضافة والدعم الفني والدومين لمدة سنة.
مدة التسليم تقريبية وتبدأ بعد تأكيد المتطلبات ودفع المبلغ المتفق عليه.`;

export const ORIGINAL_TERMS_EN = `The online store starts from 8,500 SAR, a one-time purchase with no subscriptions, in three packages: 8,500, 16,500 and 22,500 SAR.
It includes every current platform feature, payment gateway and shipping carrier integration, free hosting for one year, free technical support for one year, and a free domain.
A business website comes in three packages: 3,900, 7,900 and 10,900 SAR, paid once.
The Company package is 32,000 SAR a year, annual payment only, with no monthly option. It does not include the domain or hosting. Domain, local hosting and official email are an add-on at 4,500 SAR a year.
A service website with iOS and Android apps is 10,900 or 14,900 SAR, paid once, and the complete package is priced on requirements.
A law office or property management system comes in three packages: 7,900, 12,500 and 17,300 SAR, including hosting, technical support and the domain for one year.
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

export const TERMS_AR = `المنصة متجر إلكتروني مستقل لكل عميل، بدون اشتراكات.

المتجر: ثلاث باقات 8,500 و16,500 و22,500 ريال شراءً لمرة واحدة، وتشمل كلها ربط بوابات الدفع (ميسر، تابي، تمارا، مصرف الراجحي، والدفع عند الاستلام) وشركات الشحن (أرامكس، سمسا، أوتو، طرود، والبريد السعودي)، وفاتورة زاتكا من الباقة المتوسطة.
مع المتجر مجاناً: استضافة لمدة سنة، ودعم فني لمدة سنة، ودومين.
الموقع الخدمي مع تطبيقي iOS وAndroid: 10,900 و14,900 ريال مرة واحدة، والمتكاملة حسب المتطلبات. ومواصفات كل باقة وجدول المقارنة في hassandev.sa/packages.
الموقع التعريفي: 4,900 و7,900 و10,900 ريال مرة واحدة.
باقة الشركات: 32,000 ريال سنوياً، والدفع سنوي فقط بلا خيار شهري. لا تشمل الدومين ولا الاستضافة. الدومين والاستضافة المحلية والبريد الرسمي إضافة بـ 4,500 ريال سنوياً.
أنظمة إدارة مكتب محاماة أو أملاك: 7,900 و12,500 و17,300 ريال، شاملة الاستضافة والدعم الفني والدومين لمدة سنة.
برنامج المحاسب المحترف (almohasebpro.com): 39 ريال شهرياً أو 390 ريال سنوياً، مع تجربة مجانية 7 أيام.

الدعم الفني يشمل إصلاح الأعطال في ما تم تسليمه. الميزات الجديدة تتسعّر بشكل منفصل.
التسليم سريع ويتوقف على تسليم المحتوى في وقته. مدة التسليم التقريبية لكل باقة مكتوبة في صفحتها وفي عقدها.`;

export const TERMS_EN = `The platform is an independent online store for each client, with no subscriptions.

Store: three packages at 8,500, 16,500 and 22,500 SAR as a one-time purchase, all with payment gateways (Moyasar, Tabby, Tamara, Al Rajhi and cash on delivery), shipping carriers (Aramex, SMSA, OTO, Torod and Saudi Post), and a ZATCA e-invoice from the Standard package.
Free with the store: one year of hosting, one year of technical support, and a domain.
Service website with iOS and Android apps: 10,900 or 14,900 SAR, paid once, and the complete package is priced on requirements. Each package and the comparison table are at hassandev.sa/packages.
Business website: 4,900, 7,900 or 10,900 SAR, paid once.
Company package: 32,000 SAR a year, annual payment only, with no monthly option. It does not include the domain or hosting. Domain, local hosting and official email are an add-on at 4,500 SAR a year.
Law office or property management systems: 7,900, 12,500 or 17,300 SAR, including hosting, technical support and the domain for one year.
Professional Accountant software (almohasebpro.com): 39 SAR a month or 390 SAR a year, with a 7-day free trial.

Technical support covers defects in what was delivered. Any new feature request is quoted and paid separately.
Delivery is fast and depends on the content arriving on time. The approximate delivery time of each package is on its page and in its contract.`;

// سطر الدفع يحيل إلى جدول الدفعات في الوثيقة (lib/quote-defaults.js يبني الجدول)
export const PAYMENT_TERM_AR = "الدفعات حسب جدول الدفعات في هذه الوثيقة، بالتحويل البنكي على الحساب الموضح فيها فقط.";

export const QUOTE_TERMS_AR = [
  PAYMENT_TERM_AR,
  "مدة التنفيذ تتوقف على تسليم المحتوى في وقته، ولا يُوعد بعدد أيام ثابت.",
  "المتجر شراء لمرة واحدة بدون اشتراكات، ويشمل استضافة ودعماً فنياً مجاناً لسنة ودوميناً مجانياً. عمولات بوابات الدفع على العميل.",
  "إصلاح الأعطال في ما تم تسليمه داخل الدعم. الميزات الجديدة تتسعّر بشكل منفصل.",
  "المحتوى والبيانات وملكية النطاق تعود للعميل بالكامل.",
];

const QUOTE_TERM_REPLACEMENTS = [
  [
    "لا يشمل العرض رسوم النطاق والاستضافة ولا عمولات بوابات الدفع ما لم يُذكر خلاف ذلك.",
    "المتجر شراء لمرة واحدة بدون اشتراكات، ويشمل استضافة ودعماً فنياً مجاناً لسنة ودوميناً مجانياً. عمولات بوابات الدفع على العميل.",
  ],
  ["الاشتراك الشهري يشمل الاستضافة والدعم والنسخ الاحتياطي والتحديثات. النطاق وعمولات بوابات الدفع على العميل ما لم يُذكر في العرض.", "المتجر شراء لمرة واحدة بدون اشتراكات، ويشمل استضافة ودعماً فنياً مجاناً لسنة ودوميناً مجانياً. عمولات بوابات الدفع على العميل."],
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
    name: "المتجر الإلكتروني الجاهز",
    description: OFFER_DESC_AR,
    brand: { "@type": "Brand", name: "المطور حسن" },
    offers: [
      { "@type": "Offer", name: "متجر إلكتروني: الباقة الأساسية", price: "8500", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "متجر إلكتروني: الباقة المتوسطة", price: "16500", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "متجر إلكتروني: الباقة المتكاملة", price: "22500", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "موقع تعريفي: الباقة الأساسية", price: "4900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "باقة الشركات", price: "32000", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "موقع خدمي مع تطبيق iOS وAndroid: الباقة الأساسية", price: "10900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      { "@type": "Offer", name: "نظام إدارة أعمال (مكتب محاماة أو أملاك، شامل الاستضافة والدعم والدومين لسنة)", price: "7900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
    ],
  };
}

const PREV_PACKAGES_SUB_AR = "باقات واضحة لكل خدمة بدون اشتراكات: الموقع التعريفي يبدأ من 4,900 ريال، والمتجر الإلكتروني يبدأ من 8,500 ريال، والموقع الخدمي مع تطبيقي iOS وAndroid يبدأ من 10,900 ريال. وأنظمة إدارة مكتب محاماة أو أملاك من 7,900 ريال. الدفع مرة واحدة مع دومين واستضافة ودعم فني مجاناً لسنة، وجدول المقارنة في صفحة الباقات. وبرنامج المحاسب المحترف بـ 39 ريال شهرياً أو 390 ريال سنوياً مع تجربة مجانية 7 أيام.";
const PREV_PACKAGES_SUB_EN = "Clear packages for each service, no subscriptions: a business website starts from 4,900 SAR, an online store from 8,500 SAR, and a service website with iOS and Android apps from 10,900 SAR. A law office or property management system starts from 7,900 SAR. You pay once, with a free domain, hosting and support for a year, and the comparison table is on the packages page. The Professional Accountant software is 39 SAR a month or 390 SAR a year with a 7-day free trial.";

const TITLE_FIELDS_AR = {
  packagesSub: [STORE_ONLY_SUB_AR, PREV_PACKAGES_SUB_AR],
  addons: ["ما زال {قريباً}"],
  addonsSub: ["هذه البنود ليست مفعّلة على حسابات حقيقية، ولا تُعرض كخدمة تعمل اليوم."],
};

const TITLE_FIELDS_EN = {
  packagesSub: [STORE_ONLY_SUB_EN, PREV_PACKAGES_SUB_EN],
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
    if (olds.includes(String(base[key] || "").trim()) || LEGACY_PRICE.test(String(base[key] || ""))) base[key] = fresh[key];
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
