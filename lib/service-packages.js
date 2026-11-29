// الباقات التفصيلية: مصدر واحد للأسعار والمواصفات تستخدمه صفحات الباقات وصورها والعقود وعروض الأسعار.
// كل باقة أعلى تشمل كل ما في الباقة التي قبلها من نفس الخدمة.
// بدون استيراد من ملفات أخرى حتى يقرأه سكربت توليد الصور أيضاً.

export const SITE_DOMAIN = "hassandev.sa";

// يشمل كل الباقات
export const ALWAYS_INCLUDED = {
  ar: ["دومين مجاني لمدة سنة", "استضافة مجانية لمدة سنة", "دعم فني لمدة سنة", "ضبط تحسين محركات البحث (SEO)", "تحديثات أمنية مستمرة"],
  en: ["Free domain for one year", "Free hosting for one year", "One year of technical support", "SEO setup", "Continuous security updates"],
};

// غير مشمول في كل الباقات
export const NOT_INCLUDED = {
  ar: ["كتابة المحتوى وتصوير المنتجات", "رسوم بوابات الدفع وشركات الشحن", "رسوم حسابات المطوّرين في آبل وقوقل"],
  en: ["Content writing and product photography", "Payment gateway and shipping company fees", "Apple and Google developer account fees"],
};

// تعريف التعديل في صفحات الباقات وعروض الأسعار والعقود
export const REVISION_NOTE = {
  ar: "التعديل يعني تغيير محتوى موجود (النصوص أو الألوان أو الترتيب أو الصور)، ولا يشمل إضافة ميزات جديدة. أي ميزة جديدة تُسعّر بشكل منفصل.",
  en: "A revision means changing existing content (text, colors, order or images), not adding new features. Any new feature is quoted separately.",
};

export const APP_REVIEW_NOTE = {
  ar: "نشر التطبيقات يعتمد على مراجعة App Store وGoogle Play، وغالباً من أسبوع إلى أسبوعين.",
  en: "Publishing the apps depends on App Store and Google Play review, usually about one to two weeks.",
};

export const CATEGORIES = [
  {
    id: "intro",
    ar: "الموقع التعريفي",
    en: "Business website",
    leadAr: "موقع يعرّف بنشاطك أو شركتك، بلوحة تحكم كاملة، يبدأ من 2,300 ريال.",
    leadEn: "A website that presents your business, with a full control panel, starting from 2,300 SAR.",
    // [المستوى الذي تبدأ منه الميزة، عربي، إنجليزي]
    features: [
      [0, "تصميم احترافي متجاوب مع الجوال والكمبيوتر", "Professional responsive design for mobile and desktop"],
      [0, "لوحة تحكم كاملة مع إحصائيات الزوار", "Full control panel with visitor statistics"],
      [0, "زر واتساب للتواصل المباشر", "WhatsApp button for direct contact"],
      [1, "نماذج تواصل وحجز", "Contact and booking forms"],
      [1, "الموقع بالعربي والإنجليزي", "Arabic and English website"],
      [2, "مدونة لنشر المقالات والأخبار", "Blog for articles and news"],
      [2, "ربط خرائط قوقل وأدوات التحليلات", "Google Maps and analytics integration"],
      [3, "تطبيق تعريفي iOS وAndroid باسم نشاطك", "Introductory iOS and Android app in your business name"],
    ],
  },
  {
    id: "store",
    ar: "المتاجر الإلكترونية",
    en: "Online stores",
    leadAr: "متجر إلكتروني يبدأ من 8,500 ريال بدون تطبيقات، والمتجر مع تطبيقين iOS وAndroid يبدأ من 12,500 ريال.",
    leadEn: "An online store starting from 8,500 SAR without apps. A store with two iOS and Android apps starts from 12,500 SAR.",
    features: [
      [0, "متجر عربي وإنجليزي مع لوحة تحكم للتاجر", "Arabic and English store with a merchant dashboard"],
      [0, "ربط بوابات الدفع", "Payment gateway integration"],
      [0, "ربط شركات الشحن", "Shipping company integration"],
      [0, "تتبع الطلبات للعميل والتاجر", "Order tracking for the customer and the merchant"],
      [0, "استيراد المنتجات من سلة أو زد أو Shopify أو Excel", "Product import from Salla, Zid, Shopify or Excel"],
      [0, "كوبونات خصم وعروض", "Discount coupons and offers"],
      [0, "تقييمات المنتجات وقائمة المفضلة", "Product reviews and wishlist"],
      [1, "تطبيقان iOS وAndroid باسم المتجر مع الإشعارات", "Store-branded iOS and Android apps with push notifications"],
      [1, "تذكير السلات المتروكة", "Abandoned cart reminders"],
      [2, "فوترة إلكترونية متوافقة مع هيئة الزكاة والضريبة والجمارك", "ZATCA-compliant e-invoicing"],
      [2, "نقاط ولاء ومكافآت للعملاء", "Customer loyalty points and rewards"],
      [2, "برنامج تسويق بالعمولة (أفلييت)", "Affiliate marketing program"],
      [2, "تقارير مبيعات متقدمة", "Advanced sales reports"],
      [3, "بطاقات هدايا ومحفظة رصيد للعميل", "Gift cards and customer wallet"],
      [3, "اشتراكات وطلبات متكررة", "Subscriptions and recurring orders"],
      [3, "فروع ومخزون متعدد ونقاط بيع (POS)", "Multiple branches, multi-inventory and point of sale (POS)"],
      [3, "صلاحيات متعددة للموظفين", "Multiple staff permissions"],
      [4, "تصميم هوية كاملة خاصة بالمتجر، وواجهة مصممة من الصفر بدون قالب جاهز", "Full custom brand identity and a storefront designed from scratch, no template"],
      [4, "تخصيص كامل للإعدادات وطريقة سير الطلبات حسب طريقة عملك", "Full customization of settings and the order workflow to match how you work"],
      [4, "تطبيقات iOS وAndroid بتصميم خاص بهوية المتجر", "iOS and Android apps custom-designed for the store identity"],
      [4, "حتى 3 ميزات برمجية خاصة تُحدد بالاسم في العقد", "Up to 3 custom features, named in the contract"],
      [4, "ربط مع أنظمتك: المحاسبة وERP والمستودعات وشركات شحن إضافية", "Integration with your systems: accounting, ERP, warehouses and extra shipping companies"],
      [4, "تعدد العملات ولغات إضافية، والبيع داخل السعودية وخارجها", "Multiple currencies and extra languages, selling inside and outside Saudi Arabia"],
      [4, "سيرفر مستقل بأداء أعلى، ونسخ احتياطي يومي", "Dedicated higher-performance server with daily backups"],
      [4, "مدير حساب مخصص، ودعم أولوية على مدار الساعة", "Dedicated account manager and 24/7 priority support"],
      [4, "تدريب فريقك على إدارة المتجر", "Training for your team on running the store"],
    ],
  },
  {
    id: "service",
    ar: "المواقع الخدمية مع التطبيقات",
    en: "Service websites with apps",
    leadAr: "موقع خدمي لاستقبال الطلبات أو الحجوزات مع تطبيقين iOS وAndroid، يبدأ من 11,300 ريال.",
    leadEn: "A service website for orders or bookings with iOS and Android apps, starting from 11,300 SAR.",
    features: [
      [0, "موقع خدمي لاستقبال الطلبات أو الحجوزات", "Service website for orders or bookings"],
      [0, "تطبيقان iOS وAndroid للعملاء", "iOS and Android customer apps"],
      [0, "حسابات العملاء وإدارة الطلبات", "Customer accounts and order management"],
      [0, "لوحة تحكم لإدارة الطلبات والمحتوى", "Dashboard to manage orders and content"],
      [1, "الدفع الإلكتروني داخل الموقع والتطبيق", "Online payments in the website and the apps"],
      [1, "إشعارات للعملاء", "Customer notifications"],
      [1, "لوحة خاصة لمزودي الخدمة", "Service provider dashboard"],
      [2, "تخصيص كامل حسب فكرة مشروعك", "Full customization to your project idea"],
      [2, "ربط مع أنظمة خارجية", "Integration with external systems"],
    ],
  },
];

// كل باقة: الرابط الثابت، المستوى داخل الخدمة، السعر، والمواصفات
export const SERVICE_PACKAGES = [
  // الموقع التعريفي
  { slug: "intro-basic", cat: "intro", level: 0, price: 2300, ar: "الأساسية", en: "Basic",
    pages: ["حتى 5 صفحات", "Up to 5 pages"], languages: ["عربي", "Arabic"], revisions: ["تعديلان بعد التسليم", "2 revisions after delivery"],
    delivery: ["5 أيام", "5 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "intro-pro", cat: "intro", level: 1, price: 4500, ar: "الاحترافية", en: "Professional", featured: true,
    pages: ["حتى 10 صفحات", "Up to 10 pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["3 تعديلات بعد التسليم", "3 revisions after delivery"],
    delivery: ["7 أيام", "7 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "intro-advanced", cat: "intro", level: 2, price: 7500, ar: "المتقدمة", en: "Advanced",
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 تعديلات بعد التسليم", "5 revisions after delivery"],
    delivery: ["10 أيام", "10 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "intro-complete", cat: "intro", level: 3, price: 11000, ar: "المتكاملة", en: "Complete", apps: true,
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 تعديلات بعد التسليم", "5 revisions after delivery"],
    delivery: ["3 أسابيع", "3 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // المتاجر
  { slug: "store-no-apps", cat: "store", level: 0, price: 8500, ar: "المتجر بدون تطبيقات", en: "Store without apps",
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["أسبوعان", "2 weeks"], support: ["دعم فني عادي لمدة سنة", "Standard technical support for one year"] },
  { slug: "store-basic", cat: "store", level: 1, price: 12500, ar: "الأساسية مع تطبيقين", en: "Basic with two apps", apps: true, featured: true,
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["3 إلى 4 أسابيع", "3 to 4 weeks"], support: ["دعم فني عادي لمدة سنة", "Standard technical support for one year"] },
  { slug: "store-pro", cat: "store", level: 2, price: 16500, ar: "الاحترافية", en: "Professional", apps: true,
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["4 أسابيع", "4 weeks"], support: ["دعم فني بأولوية لمدة سنة", "Priority technical support for one year"] },
  { slug: "store-complete", cat: "store", level: 3, price: 22000, ar: "المتكاملة", en: "Complete", apps: true,
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["5 إلى 6 أسابيع", "5 to 6 weeks"], support: ["دعم فني بأولوية لمدة سنة", "Priority technical support for one year"] },
  { slug: "store-enterprise", cat: "store", level: 4, price: 39000, ar: "المؤسسية", en: "Enterprise", apps: true, customFeatures: 3,
    languages: ["عربي وإنجليزي ولغات إضافية", "Arabic, English and extra languages"], revisions: ["تعديلات بلا حد لمدة 3 أشهر بعد التسليم", "Unlimited revisions for 3 months after delivery"],
    delivery: ["8 إلى 10 أسابيع", "8 to 10 weeks"], support: ["مدير حساب مخصص ودعم أولوية على مدار الساعة لمدة سنة", "Dedicated account manager and 24/7 priority support for one year"] },
  // المواقع الخدمية مع التطبيقات
  { slug: "service-basic", cat: "service", level: 0, price: 11300, ar: "الأساسية", en: "Basic", apps: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["4 أسابيع", "4 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "service-pro", cat: "service", level: 1, price: 16500, ar: "الاحترافية", en: "Professional", apps: true, featured: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["6 أسابيع", "6 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "service-complete", cat: "service", level: 2, price: 24000, ar: "المتكاملة", en: "Complete", apps: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["8 أسابيع", "8 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
];

export const PACKAGE_SLUGS = SERVICE_PACKAGES.map((p) => p.slug);
export const categoryOf = (p) => CATEGORIES.find((c) => c.id === p.cat);
export const packageBySlug = (slug) => SERVICE_PACKAGES.find((p) => p.slug === slug) || null;
export const packagesIn = (cat) => SERVICE_PACKAGES.filter((p) => p.cat === cat);
export const formatPrice = (n) => Number(n).toLocaleString("en-US");
export const packagePath = (p, lang) => `${lang === "en" ? "/en" : ""}/packages/${typeof p === "string" ? p : p.slug}`;
export const packageImage = (p, ext = "png") => `/images/packages/${typeof p === "string" ? p : p.slug}.${ext}`;
export const startsFrom = (cat) => Math.min(...packagesIn(cat).map((p) => p.price));

// الاسم الكامل: «الموقع التعريفي: الباقة الأساسية»
export function packageTitle(p, lang) {
  const c = categoryOf(p);
  if (lang === "en") return `${c.en}: ${p.en}${/package/i.test(p.en) ? "" : " package"}`;
  const name = p.ar.startsWith("المتجر") ? p.ar : `الباقة ${p.ar}`;
  return `${c.ar}: ${name}`;
}

// كل مزايا الباقة (تراكمية: ما في الباقات الأقل من نفس الخدمة + ما في مستواها)
export function packageFeatures(p, lang) {
  const i = lang === "en" ? 2 : 1;
  return categoryOf(p).features.filter((f) => f[0] <= p.level).map((f) => f[i]);
}

// المزايا التي تضيفها هذه الباقة على التي قبلها
export function packageNewFeatures(p, lang) {
  const i = lang === "en" ? 2 : 1;
  return categoryOf(p).features.filter((f) => f[0] === p.level).map((f) => f[i]);
}

// بنود المواصفات (الصفحات واللغات والتعديلات ومدة التسليم والدعم)
export function packageSpecs(p, lang) {
  const i = lang === "en" ? 1 : 0;
  const en = lang === "en";
  const rows = [];
  if (p.pages) rows.push([en ? "Pages" : "الصفحات", p.pages[i]]);
  if (p.languages) rows.push([en ? "Languages" : "اللغات", p.languages[i]]);
  if (p.revisions) rows.push([en ? "Revisions" : "التعديلات", p.revisions[i]]);
  rows.push([en ? "Delivery" : "مدة التسليم", p.delivery[i]]);
  rows.push([en ? "Support" : "الدعم", p.support[i]]);
  return rows;
}

// يبني بنود عرض السعر أو العقد من الباقة نفسها (السعر والمواصفات الكاملة والمشمول وغير المشمول والتسليم والدعم)
export function packageDocParts(slugOrPkg, { customFeatures = [] } = {}) {
  const p = typeof slugOrPkg === "string" ? packageBySlug(slugOrPkg) : slugOrPkg;
  if (!p) return null;
  const custom = (Array.isArray(customFeatures) ? customFeatures : String(customFeatures || "").split("\n"))
    .map((x) => String(x || "").trim())
    .filter(Boolean)
    .slice(0, p.customFeatures || 0);
  const title = packageTitle(p, "ar");
  const specs = packageSpecs(p, "ar");
  const features = [...packageFeatures(p, "ar"), ...ALWAYS_INCLUDED.ar];
  const section = {
    title,
    desc: `باقة «${p.ar}» من ${categoryOf(p).ar} بسعر ثابت يُدفع مرة واحدة، بالمواصفات المذكورة في ملحق هذه الوثيقة.`,
    qty: 1,
    price: p.price,
    note: `مدة التسليم: ${p.delivery[0]}`,
    features,
    tags: [p.slug],
  };
  const annex = [
    {
      title: `مواصفات الباقة: ${title}`,
      intro: `هذه المواصفات من صفحة الباقة على الموقع https://www.${SITE_DOMAIN}${packagePath(p)}`,
      points: [...specs.map(([k, v]) => `${k}: ${v}`), ...(p.revisions ? [`تعريف التعديل: ${REVISION_NOTE.ar}`] : []), ...packageFeatures(p, "ar")],
    },
    { title: "مشمول في الباقة", intro: "", points: [...ALWAYS_INCLUDED.ar] },
    { title: "غير مشمول في الباقة", intro: "", points: [...NOT_INCLUDED.ar, ...(p.apps ? [APP_REVIEW_NOTE.ar] : [])] },
  ];
  if (p.customFeatures) {
    annex.push({
      title: `الميزات البرمجية الخاصة (حتى ${p.customFeatures} ميزات)`,
      intro: "الميزات الخاصة المتفق عليها بالاسم، وأي ميزة غيرها تتسعّر بشكل منفصل.",
      points: custom.length ? custom.map((x, i) => `${i + 1}. ${x}`) : ["تُحدد الميزات بالاسم قبل اعتماد الوثيقة."],
    });
  }
  return {
    pkg: p.slug,
    title,
    sections: [section],
    duration: p.delivery[0],
    support: [p.support[0], ...(p.revisions ? [p.revisions[0], REVISION_NOTE.ar] : []), "تحديثات أمنية مستمرة خلال مدة الدعم"],
    annex,
    customFeatures: custom,
  };
}

// بطاقات الباقات الحالية في الرئيسية وصفحة الباقات: كل بطاقة تفتح صفحة الباقة المطابقة لها
export function cardPackageSlug(card) {
  const price = String(card?.price ?? "").replace(/\D/g, "");
  const name = String(card?.name || "");
  if (price === "2300" || /تعريفي|business website/i.test(name)) return "intro-basic";
  if (price === "11300" || /خدمي|service website/i.test(name)) return "service-basic";
  if (price === "8500" || /متجر|store/i.test(name)) return "store-no-apps";
  return null;
}

// بطاقة المتجر الحالية (8,500 ريال) خارج الرئيسية: التطبيقان في المتجر مع تطبيقين من 12,500 ريال
export function storeCardFeatures(features, lang) {
  const line = lang === "en"
    ? "Two iOS and Android apps: the store with two apps starts from 12,500 SAR"
    : "التطبيقان iOS وAndroid: المتجر مع تطبيقين يبدأ من 12,500 ريال";
  return (features || []).map((f) => (/تطبيق iOS وAndroid للمتجر|iOS and Android app for the store/i.test(String(f)) ? line : f));
}

// بطاقة الصفحة الرئيسية: أهم مواصفات الباقة الأساسية لكل خدمة، والتفاصيل الكاملة في صفحة الباقة
export function homeCardPoints(slug, lang) {
  const p = packageBySlug(slug);
  if (!p) return [];
  const en = lang === "en";
  const i = en ? 1 : 0;
  const out = packageFeatures(p, lang).slice(0, 5);
  if (p.pages) out.unshift(p.pages[i]);
  out.push(en ? "Domain, hosting and one year of support included" : "دومين واستضافة ودعم فني لسنة");
  out.push(`${en ? "Delivery" : "التسليم"}: ${p.delivery[i]}`);
  return out;
}
