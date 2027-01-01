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

// الفئات القديمة (متعددة المستويات): تبقى فقط لقراءة الوثائق القديمة المحفوظة (عروض وعقود سابقة) ولا تظهر في الموقع
const LEGACY_CATEGORIES = [
  {
    id: "legacy-intro", legacy: true,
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
    id: "legacy-store", legacy: true,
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
    id: "legacy-service", legacy: true,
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
  {
    id: "legacy-support", legacy: true, yearly: true,
    ar: "الدعم الفني للمتجر",
    en: "Store support",
    leadAr: "السنة الأولى من الدعم الفني مجانية مع كل متجر. من السنة الثانية تختار باقة الدعم التي تناسبك وتُجدد سنوياً، والدفع مقدّم.",
    leadEn: "The first year of support is free with every store. From the second year you pick the support package that suits you, renewed yearly and paid upfront.",
    features: [
      [0, "استضافة المتجر", "Store hosting"],
      [0, "نسخ احتياطي يومي", "Daily backups"],
      [0, "تحديثات أمنية", "Security updates"],
      [0, "إصلاح الأعطال", "Bug fixes"],
      [0, "دعم عبر واتساب في ساعات العمل", "WhatsApp support during working hours"],
      [1, "متابعة تحديثات التطبيقات مع App Store وGoogle Play", "App update follow-up with the App Store and Google Play"],
      [2, "تقرير ربع سنوي لمراجعة الأداء والأمان", "Quarterly performance and security review report"],
    ],
  },
  {
    id: "legacy2-intro", legacy: true,
    ar: "الموقع التعريفي",
    en: "Business website",
    leadAr: "موقع يعرّف بنشاطك أو شركتك، بلوحة تحكم كاملة، بسعر 150 ريال.",
    leadEn: "A website that presents your business, with a full control panel, for 150 SAR.",
    // [المستوى الذي تبدأ منه الميزة، عربي، إنجليزي]
    features: [
      [0, "تصميم احترافي متجاوب مع الجوال والكمبيوتر", "Professional responsive design for mobile and desktop"],
      [0, "لوحة تحكم كاملة مع إحصائيات الزوار", "Full control panel with visitor statistics"],
      [0, "زر واتساب للتواصل المباشر", "WhatsApp button for direct contact"],
    ],
  },
  {
    id: "legacy2-store", legacy: true,
    ar: "المتجر الإلكتروني",
    en: "Online store",
    leadAr: "متجر إلكتروني بباقة واحدة فقط بسعر 850 ريال، بكل المزايا.",
    leadEn: "An online store in one single package for 850 SAR, with every feature.",
    features: [
      [0, "متجر عربي وإنجليزي مع لوحة تحكم للتاجر", "Arabic and English store with a merchant dashboard"],
      [0, "ربط بوابات الدفع", "Payment gateway integration"],
      [0, "ربط شركات الشحن", "Shipping company integration"],
      [0, "تتبع الطلبات للعميل والتاجر", "Order tracking for the customer and the merchant"],
      [0, "استيراد المنتجات من سلة أو زد أو Shopify أو Excel", "Product import from Salla, Zid, Shopify or Excel"],
      [0, "كوبونات خصم وعروض", "Discount coupons and offers"],
      [0, "تقييمات المنتجات وقائمة المفضلة", "Product reviews and wishlist"],
      [0, "تذكير السلات المتروكة", "Abandoned cart reminders"],
      [0, "فوترة إلكترونية متوافقة مع هيئة الزكاة والضريبة والجمارك", "ZATCA-compliant e-invoicing"],
      [0, "نقاط ولاء ومكافآت للعملاء", "Customer loyalty points and rewards"],
      [0, "برنامج تسويق بالعمولة (أفلييت)", "Affiliate marketing program"],
      [0, "تقارير مبيعات متقدمة", "Advanced sales reports"],
      [0, "بطاقات هدايا ومحفظة رصيد للعميل", "Gift cards and customer wallet"],
      [0, "اشتراكات وطلبات متكررة", "Subscriptions and recurring orders"],
      [0, "فروع ومخزون متعدد ونقاط بيع (POS)", "Multiple branches, multi-inventory and point of sale (POS)"],
      [0, "صلاحيات متعددة للموظفين", "Multiple staff permissions"],
      [0, "تصميم هوية كاملة خاصة بالمتجر، وواجهة مصممة من الصفر بدون قالب جاهز", "Full custom brand identity and a storefront designed from scratch, no template"],
      [0, "تخصيص كامل للإعدادات وطريقة سير الطلبات حسب طريقة عملك", "Full customization of settings and the order workflow to match how you work"],
      [0, "حتى 3 ميزات برمجية خاصة تُحدد بالاسم في العقد", "Up to 3 custom features, named in the contract"],
      [0, "ربط مع أنظمتك: المحاسبة وERP والمستودعات وشركات شحن إضافية", "Integration with your systems: accounting, ERP, warehouses and extra shipping companies"],
      [0, "تعدد العملات ولغات إضافية، والبيع داخل السعودية وخارجها", "Multiple currencies and extra languages, selling inside and outside Saudi Arabia"],
      [0, "سيرفر مستقل بأداء أعلى، ونسخ احتياطي يومي", "Dedicated higher-performance server with daily backups"],
      [0, "مدير حساب مخصص، ودعم أولوية على مدار الساعة", "Dedicated account manager and 24/7 priority support"],
      [0, "تدريب فريقك على إدارة المتجر", "Training for your team on running the store"],
    ],
  },
  {
    id: "legacy2-service", legacy: true,
    ar: "التطبيقات",
    en: "Apps",
    leadAr: "تطبيقا iOS وAndroid لمتجر أو لخدمات، مع الموقع ولوحة التحكم، بسعر 1,700 ريال.",
    leadEn: "iOS and Android apps for a store or a service, with the website and the control dashboard, for 1,700 SAR.",
    features: [
      [0, "تطبيقان iOS وAndroid (لمتجر أو لخدمات)", "iOS and Android apps (for a store or for services)"],
      [0, "موقع إلكتروني مرتبط بالتطبيقين", "A website connected to the two apps"],
      [0, "لوحة تحكم واحدة لإدارة الطلبات والمحتوى", "One dashboard to manage orders and content"],
      [0, "حسابات العملاء وإدارة الطلبات", "Customer accounts and order management"],
      [0, "إشعارات للعملاء", "Customer notifications"],
      [0, "الدفع الإلكتروني داخل الموقع والتطبيق", "Online payments in the website and the apps"],
    ],
  },
  {
    id: "legacy-intro3", legacy: true,
    ar: "الموقع التعريفي",
    en: "Business website",
    leadAr: "موقع يعرّف بنشاطك أو شركتك بلوحة تحكم كاملة، في أربع باقات تبدأ من 1,500 ريال.",
    leadEn: "A website that presents your business with a full control panel, in four packages starting from 1,500 SAR.",
    // [المستوى الذي تبدأ منه الميزة، عربي، إنجليزي]
    features: [
      [0, "تصميم احترافي متجاوب مع الجوال والكمبيوتر", "Professional responsive design for mobile and desktop"],
      [0, "لوحة تحكم كاملة مع إحصائيات الزوار", "Full control panel with visitor statistics"],
      [0, "زر واتساب للتواصل المباشر", "WhatsApp button for direct contact"],
      [1, "نماذج تواصل وحجز", "Contact and booking forms"],
      [1, "الموقع بالعربي والإنجليزي", "Arabic and English website"],
      [1, "ربط خرائط قوقل وأدوات التحليلات", "Google Maps and analytics integration"],
      [2, "مدونة لنشر المقالات والأخبار", "Blog for articles and news"],
      [2, "تصميم خاص بهويتك من الصفر بدون قالب جاهز", "A design made for your brand from scratch, no template"],
      [3, "بريد على نطاق شركتك داخل لوحة التحكم، والرد منه باسم الشركة (حتى 3,000 رسالة شهرياً)", "Company-domain email inside the dashboard, replying in the company's name (up to 3,000 messages a month)"],
      [3, "حسابات للموظفين حتى 10 بصلاحيات مختلفة", "Staff accounts, up to 10, with different permissions"],
      [3, "تتبع الإعلانات: بكسلات Meta وSnapchat وTikTok وX", "Ad tracking: Meta, Snapchat, TikTok and X pixels"],
      [3, "عناوين بريد غير محدودة وتوزيع الإشعارات على الموظفين", "Unlimited email addresses, with notifications routed to staff"],
      [3, "رد تلقائي على العملاء وشعار الشركة داخل الرسائل", "Auto-reply to customers, with the company logo in emails"],
    ],
  },
  {
    id: "legacy-property", legacy: true,
    ar: "نظام إدارة الأملاك",
    en: "Property management",
    leadAr: "نظام لإدارة الأملاك بلوحة تحكم، بسعر 1,700 ريال.",
    leadEn: "A property management system with a control panel, for 1,700 SAR.",
    features: [
      [0, "نظام إدارة أملاك بلوحة تحكم", "Property management system with a control panel"],
    ],
  },
];

const RETIRED_CATEGORIES = [
  {
    id: "intro-2026",
    ar: "الموقع التعريفي",
    en: "Business website",
    leadAr: "موقع يعرّف بنشاطك أو شركتك بلوحة تحكم كاملة. ثلاث باقات تُدفع مرة واحدة تبدأ من 4,900 ريال، وباقة الشركات بـ 32,000 ريال سنوياً.",
    leadEn: "A website that presents your business with a full control panel. Three one-time packages start from 4,900 SAR, and the Company package is 32,000 SAR a year.",
    // [المستوى الذي تبدأ منه الميزة، عربي، إنجليزي]
    features: [
      [0, "تصميم احترافي متجاوب مع الجوال والكمبيوتر", "Professional responsive design for mobile and desktop"],
      [0, "لوحة تحكم كاملة مع إحصائيات الزوار", "Full control panel with visitor statistics"],
      [0, "زر واتساب للتواصل المباشر", "WhatsApp button for direct contact"],
      [0, "نماذج تواصل وحجز", "Contact and booking forms"],
      [0, "الموقع بالعربي والإنجليزي", "Arabic and English website"],
      [0, "ربط خرائط قوقل وأدوات التحليلات", "Google Maps and analytics integration"],
      [1, "مدونة لنشر المقالات والأخبار", "Blog for articles and news"],
      [1, "تصميم خاص بهويتك من الصفر بدون قالب جاهز", "A design made for your brand from scratch, no template"],
      [2, "بريد على نطاق شركتك داخل لوحة التحكم، والرد منه باسم الشركة (حتى 3,000 رسالة شهرياً)", "Company-domain email inside the dashboard, replying in the company's name (up to 3,000 messages a month)"],
      [2, "حسابات للموظفين حتى 10 بصلاحيات مختلفة", "Staff accounts, up to 10, with different permissions"],
      [2, "تتبع الإعلانات: بكسلات Meta وSnapchat وTikTok وX", "Ad tracking: Meta, Snapchat, TikTok and X pixels"],
      [2, "عناوين بريد غير محدودة وتوزيع الإشعارات على الموظفين", "Unlimited email addresses, with notifications routed to staff"],
      [2, "رد تلقائي على العملاء وشعار الشركة داخل الرسائل", "Auto-reply to customers, with the company logo in emails"],
      [3, "إحصائيات متقدمة وتقرير شهري مع توصيات", "Advanced statistics and a monthly report with recommendations"],
      [3, "حماية ونسخ احتياطي ومتابعة دائمة", "Protection, backups and ongoing follow-up"],
    ],
  },
  {
    id: "store",
    ar: "المتجر الإلكتروني",
    en: "Online store",
    leadAr: "متجر إلكتروني بلوحة تحكم للتاجر وربط الدفع والشحن، في ثلاث باقات تبدأ من 8,500 ريال.",
    leadEn: "An online store with a merchant dashboard and payment and shipping integration, in three packages starting from 8,500 SAR.",
    features: [
      [0, "متجر عربي وإنجليزي مع لوحة تحكم للتاجر", "Arabic and English store with a merchant dashboard"],
      [0, "ربط بوابات الدفع", "Payment gateway integration"],
      [0, "ربط شركات الشحن", "Shipping company integration"],
      [0, "تتبع الطلبات للعميل والتاجر", "Order tracking for the customer and the merchant"],
      [0, "استيراد المنتجات من سلة أو زد أو Shopify أو Excel", "Product import from Salla, Zid, Shopify or Excel"],
      [0, "كوبونات خصم وعروض", "Discount coupons and offers"],
      [0, "تقييمات المنتجات وقائمة المفضلة", "Product reviews and wishlist"],
      [1, "تطبيقان iOS وAndroid باسم المتجر مع الإشعارات", "Store-branded iOS and Android apps with push notifications"],
      [1, "فوترة إلكترونية متوافقة مع هيئة الزكاة والضريبة والجمارك", "ZATCA-compliant e-invoicing"],
      [1, "تذكير السلات المتروكة", "Abandoned cart reminders"],
      [1, "نقاط ولاء ومكافآت للعملاء", "Customer loyalty points and rewards"],
      [1, "برنامج تسويق بالعمولة (أفلييت)", "Affiliate marketing program"],
      [1, "تقارير مبيعات متقدمة", "Advanced sales reports"],
      [2, "تصميم خاص بهويتك من الصفر بدون قالب جاهز", "A design made for your brand from scratch, no template"],
      [2, "بطاقات هدايا ومحفظة رصيد للعميل", "Gift cards and customer wallet"],
      [2, "اشتراكات وطلبات متكررة", "Subscriptions and recurring orders"],
      [2, "فروع ومخزون متعدد ونقاط بيع (POS)", "Multiple branches, multi-inventory and point of sale (POS)"],
      [2, "صلاحيات متعددة للموظفين", "Multiple staff permissions"],
    ],
  },
  {
    id: "service",
    ar: "الموقع الخدمي مع التطبيق",
    en: "Service website with apps",
    leadAr: "موقع لاستقبال الطلبات أو الحجوزات مع تطبيقي iOS وAndroid ولوحة تحكم، يبدأ من 10,900 ريال.",
    leadEn: "A website for orders or bookings with iOS and Android apps and a dashboard, starting from 10,900 SAR.",
    // العمود الثالث في جدول المقارنة: ليس باقة بسعر ثابت، يُسعّر حسب المتطلبات
    custom: { level: 2, ar: "المتكاملة", en: "Complete", priceAr: "تبدأ من 19,900 ريال حسب المتطلبات", priceEn: "From 19,900 SAR, based on requirements" },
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
      [2, "ميزات برمجية خاصة تُكتب بالاسم في العقد", "Custom features named in the contract"],
    ],
  },
  {
    id: "systems",
    ar: "أنظمة إدارة الأعمال",
    en: "Business management systems",
    leadAr: "نظام لإدارة مكتب محاماة أو أملاك أو نشاط مشابه بلوحة تحكم، في ثلاث باقات تبدأ من 7,900 ريال.",
    leadEn: "A management system for a law office, a property business or a similar activity, with a control panel, in three packages starting from 7,900 SAR.",
    features: [
      [0, "نظام لنشاط واحد (مكتب محاماة أو أملاك) بالعربي ومن اليمين إلى اليسار", "A system for one business (a law office or properties), in Arabic and right to left"],
      [0, "ملف موحّد لكل قضية أو عقار: الأطراف والبيانات والمستندات والحالة", "One file for each case or property: parties, data, documents and status"],
      [0, "أرشيف مستندات بمجلدات ونسخ واسترجاع، ورفع من كاميرا الجوال", "Document archive with folders, versions and restore, and upload from the phone camera"],
      [0, "إسناد المهام لموظف بموعد نهائي ومتابعة مراحلها", "Task assignment with a deadline and stage tracking"],
      [0, "بحث بالاسم أو رقم الهوية أو رقم الملف", "Search by name, ID number or file number"],
      [0, "لوحة يومية: مواعيد اليوم والمهام المتأخرة وآخر المستندات", "Daily dashboard: today's appointments, overdue tasks and the latest documents"],
      [0, "حتى 5 مستخدمين بثلاث صلاحيات", "Up to 5 users with three permission levels"],
      [0, "تشفير البيانات ونسخ احتياطي يومي", "Data encryption and a daily backup"],
      [1, "حتى 15 مستخدماً بأدوار متعددة (مدير، مختص، استقبال، أرشيف، محاسب)", "Up to 15 users with several roles (manager, specialist, reception, archive, accountant)"],
      [1, "تنبيهات المواعيد وانتهاء الوكالات أو العقود داخل النظام وبالبريد", "Alerts for appointments and for expiring powers of attorney or contracts, in the system and by email"],
      [1, "تقويم هجري وميلادي مع منع تعارض المواعيد", "Hijri and Gregorian calendar that blocks clashing appointments"],
      [1, "فواتير وسندات برمز QR وتصدير Excel وPDF", "Invoices and receipts with a QR code, with Excel and PDF export"],
      [1, "سجل تدقيق لا يُعدَّل: من أضاف أو عدّل أو حذف ومتى", "A tamper-proof audit log: who added, edited or deleted, and when"],
      [1, "نسخ معاملة جديدة من سابقة بضغطة", "Create a new transaction from a previous one in one click"],
      [1, "تقارير وإحصائيات للمكتب", "Office reports and statistics"],
      [2, "بوابة للموكّل أو المالك والمستأجر بدخول برمز بريد وتأكيد الهوية", "A portal for the client, owner or tenant, with an emailed one-time code and identity confirmation"],
      [2, "خط زمني ظاهر للعميل وآخر داخلي للمكتب", "A timeline visible to the client and a separate internal one"],
      [2, "إيقاف مستخدم ونقل ملفاته ومهامه لغيره في خطوة واحدة", "Suspend a user and move their files and tasks to someone else in one step"],
      [2, "رسائل SMS وواتساب للتنبيهات (الاشتراك على حساب العميل)", "SMS and WhatsApp alerts (the subscription is on the client's account)"],
      [2, "حتى ميزتين برمجيتين خاصتين تُحدَّدان بالاسم في العقد", "Up to 2 custom features, named in the contract"],
    ],
  },
  {
    id: "support",
    yearly: true,
    ar: "الدعم الفني للمتجر",
    en: "Store support",
    leadAr: "السنة الأولى من الدعم الفني مجانية مع كل متجر. من السنة الثانية باقة واحدة بـ 300 ريال سنوياً بكل المزايا، والدفع مقدّم.",
    leadEn: "The first year of support is free with every store. From the second year there is one plan at 300 SAR a year with every feature, paid upfront.",
    features: [
      [0, "استضافة المتجر", "Store hosting"],
      [0, "نسخ احتياطي يومي", "Daily backups"],
      [0, "تحديثات أمنية", "Security updates"],
      [0, "إصلاح الأعطال", "Bug fixes"],
      [0, "دعم عبر واتساب في ساعات العمل", "WhatsApp support during working hours"],
      [0, "متابعة تحديثات التطبيقات مع App Store وGoogle Play", "App update follow-up with the App Store and Google Play"],
      [0, "تقرير ربع سنوي لمراجعة الأداء والأمان", "Quarterly performance and security review report"],
    ],
  },
];

// كل باقة: الرابط الثابت، المستوى داخل الخدمة، السعر، والمواصفات
// الباقات القديمة متعددة المستويات: تُقرأ فقط للوثائق المحفوظة ولصفحاتها القديمة التي تعرض الباقة الجديدة المطابقة
const LEGACY_PACKAGES = [
  // الموقع التعريفي
  { slug: "intro-basic", cat: "legacy-intro", level: 0, price: 2300, ar: "الأساسية", en: "Basic",
    pages: ["حتى 5 صفحات", "Up to 5 pages"], languages: ["عربي", "Arabic"], revisions: ["تعديلان بعد التسليم", "2 revisions after delivery"],
    delivery: ["5 أيام", "5 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "intro-pro", cat: "legacy-intro", level: 1, price: 4500, ar: "الاحترافية", en: "Professional", featured: true,
    pages: ["حتى 10 صفحات", "Up to 10 pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["3 تعديلات بعد التسليم", "3 revisions after delivery"],
    delivery: ["7 أيام", "7 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "intro-advanced", cat: "legacy-intro", level: 2, price: 7500, ar: "المتقدمة", en: "Advanced",
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 تعديلات بعد التسليم", "5 revisions after delivery"],
    delivery: ["10 أيام", "10 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "intro-complete", cat: "legacy-intro", level: 3, price: 11000, ar: "المتكاملة", en: "Complete", apps: true,
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 تعديلات بعد التسليم", "5 revisions after delivery"],
    delivery: ["3 أسابيع", "3 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // المتاجر
  { slug: "store-no-apps", cat: "legacy-store", level: 0, price: 8500, ar: "المتجر بدون تطبيقات", en: "Store without apps",
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["أسبوعان", "2 weeks"], support: ["دعم فني عادي لمدة سنة", "Standard technical support for one year"] },
  { slug: "store-basic", cat: "legacy-store", level: 1, price: 12500, ar: "الأساسية مع تطبيقين", en: "Basic with two apps", apps: true, featured: true,
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["3 إلى 4 أسابيع", "3 to 4 weeks"], support: ["دعم فني عادي لمدة سنة", "Standard technical support for one year"] },
  { slug: "store-pro", cat: "legacy-store", level: 2, price: 16500, ar: "الاحترافية", en: "Professional", apps: true,
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["4 أسابيع", "4 weeks"], support: ["دعم فني بأولوية لمدة سنة", "Priority technical support for one year"] },
  { slug: "store-complete", cat: "legacy-store", level: 3, price: 22000, ar: "المتكاملة", en: "Complete", apps: true,
    languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["5 إلى 6 أسابيع", "5 to 6 weeks"], support: ["دعم فني بأولوية لمدة سنة", "Priority technical support for one year"] },
  { slug: "store-enterprise", cat: "legacy-store", level: 4, price: 39000, ar: "المؤسسية", en: "Enterprise", apps: true, customFeatures: 3,
    languages: ["عربي وإنجليزي ولغات إضافية", "Arabic, English and extra languages"], revisions: ["تعديلات بلا حد لمدة 3 أشهر بعد التسليم", "Unlimited revisions for 3 months after delivery"],
    delivery: ["8 إلى 10 أسابيع", "8 to 10 weeks"], support: ["مدير حساب مخصص ودعم أولوية على مدار الساعة لمدة سنة", "Dedicated account manager and 24/7 priority support for one year"] },
  // المواقع الخدمية مع التطبيقات
  { slug: "service-basic", cat: "legacy-service", level: 0, price: 11300, ar: "الأساسية", en: "Basic", apps: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["4 أسابيع", "4 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "service-pro", cat: "legacy-service", level: 1, price: 16500, ar: "الاحترافية", en: "Professional", apps: true, featured: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["6 أسابيع", "6 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "service-complete", cat: "legacy-service", level: 2, price: 24000, ar: "المتكاملة", en: "Complete", apps: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["8 أسابيع", "8 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // الموقع التعريفي قبل اعتماد ثلاث باقات: الباقة المتكاملة (3,900) تُقرأ للوثائق المحفوظة فقط
  { slug: "website-complete", cat: "legacy-intro3", level: 2, price: 3900, ar: "المتكاملة", en: "Complete",
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 جولات تعديل بعد التسليم", "5 revision rounds after delivery"],
    delivery: ["10 أيام", "10 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // باقة الشركات الكبيرة (65,900) أُلغيت: تُقرأ للوثائق المحفوظة فقط
  { slug: "website-comprehensive", cat: "legacy-intro3", level: 3, price: 65900, ar: "الشركات الكبيرة", en: "Large Companies",
    title: ["باقة الشركات الكبيرة", "Large Companies package"],
    languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["20 تعديلاً أثناء المشروع، و3 بعد الإطلاق", "20 revisions during the project, 3 after launch"],
    delivery: ["تُحدد في عرض السعر", "Set in the quote"], support: ["دعم فني بأولوية", "Priority technical support"],
    included: {
      ar: ["كل مميزات المتكاملة: بريد رسمي واستضافة محلية ونطاق سعودي", "حسابات موظفين بصلاحيات (حتى 10)", "تتبع الإعلانات (ميتا وسناب وتيك توك وإكس)", "عناوين بريد غير محدودة مع توجيه الإشعارات", "رد تلقائي وهوية البريد بالشعار", "تصميم مخصص بالكامل من الصفر و20 تعديلاً على التصميم أثناء المشروع", "دعم فني بأولوية"],
      en: ["Everything in Complete: official email, local hosting and a Saudi domain", "Staff accounts with permissions (up to 10)", "Ad tracking (Meta, Snapchat, TikTok and X)", "Unlimited email addresses with notification routing", "Auto-reply and email branding with the logo", "Fully custom design from scratch and 20 design revisions during the project", "Priority technical support"],
    },
    notIncluded: { ar: ["المحتوى والهوية: جزئي فقط"], en: ["Content and identity: partial only"] } },
  // نظام إدارة الأملاك بسعره السابق (1,700) للوثائق المحفوظة
  { slug: "property-management", cat: "legacy-property", level: 0, price: 1700, ar: "نظام إدارة الأملاك", en: "Property management system", title: ["نظام إدارة الأملاك", "Property management system"],
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["سريع، ويتوقف على تسليمك للمحتوى", "Fast, depending on when you provide the content"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // باقات الدعم الفني السنوية (القديمة متعددة المستويات)
  { slug: "support-basic", cat: "legacy-support", level: 0, price: 1800, ar: "الدعم الأساسي", en: "Basic support",
    term: ["سنة، تُجدد سنوياً من السنة الثانية", "One year, renewed yearly from year two"],
    response: ["الرد خلال 48 ساعة في ساعات العمل", "Response within 48 hours during working hours"] },
  { slug: "support-pro", cat: "legacy-support", level: 1, price: 3500, ar: "الدعم المتقدم", en: "Advanced support", featured: true,
    term: ["سنة، تُجدد سنوياً من السنة الثانية", "One year, renewed yearly from year two"],
    response: ["الرد خلال 24 ساعة", "Response within 24 hours"], edits: ["تعديلان صغيران شهرياً", "2 small edits a month"] },
  { slug: "support-complete", cat: "legacy-support", level: 2, price: 6000, ar: "الدعم الشامل", en: "Complete support",
    term: ["سنة، تُجدد سنوياً من السنة الثانية", "One year, renewed yearly from year two"],
    response: ["رد بأولوية في نفس اليوم", "Priority same-day response"], edits: ["5 تعديلات صغيرة شهرياً", "5 small edits a month"] },
  // الباقات الواحدة السابقة (150 / 850 / 1,700) للوثائق الصادرة بها
  { slug: "intro-basic", cat: "legacy2-intro", level: 0, price: 150, ar: "الأساسية", en: "Basic",
    pages: ["حتى 5 صفحات", "Up to 5 pages"], languages: ["عربي", "Arabic"], revisions: ["تعديلان بعد التسليم", "2 revisions after delivery"],
    delivery: ["5 أيام", "5 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "online-store", cat: "legacy2-store", level: 0, price: 850, ar: "المتجر الإلكتروني", en: "Online store", title: ["المتجر الإلكتروني", "Online store"], featured: true, customFeatures: 3,
    languages: ["عربي وإنجليزي ولغات إضافية", "Arabic, English and extra languages"], revisions: ["تعديلات بلا حد لمدة 3 أشهر بعد التسليم", "Unlimited revisions for 3 months after delivery"],
    delivery: ["أسبوعان", "2 weeks"], support: ["مدير حساب مخصص ودعم أولوية على مدار الساعة لمدة سنة", "Dedicated account manager and 24/7 priority support for one year"] },
  { slug: "apps", cat: "legacy2-service", level: 0, price: 1700, ar: "تطبيقات iOS وAndroid", en: "iOS and Android apps", title: ["التطبيقات: متجر أو خدمات", "Apps: store or services"], apps: true,
    revisions: ["4 تعديلات بعد التسليم", "4 revisions after delivery"], delivery: ["4 أسابيع", "4 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
].map((p) => ({ ...p, legacy: true }));

export const RETIRED_PACKAGES = [
  // الموقع التعريفي
  { slug: "website-basic", cat: "intro-2026", level: 0, price: 4900, ar: "الأساسية", en: "Basic",
    pages: ["حتى 10 صفحات", "Up to 10 pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["3 جولات تعديل بعد التسليم", "3 revision rounds after delivery"],
    delivery: ["7 أيام", "7 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "website-pro", cat: "intro-2026", level: 1, price: 7900, ar: "المتوسطة", en: "Standard", featured: true,
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 جولات تعديل بعد التسليم", "5 revision rounds after delivery"],
    delivery: ["10 أيام", "10 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "website-advanced", cat: "intro-2026", level: 2, price: 10900, ar: "المتقدمة", en: "Advanced",
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 جولات تعديل بعد التسليم", "5 revision rounds after delivery"],
    delivery: ["14 يوماً", "14 days"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // باقة الشركات: سنوية فقط، تشمل بناء الموقع بكل مميزات المتقدمة ثم المتابعة طوال السنة. بلا خصم وبلا دفع شهري.
  { slug: "website-companies", cat: "intro-2026", level: 3, price: 32000, ar: "باقة الشركات", en: "Company package",
    title: ["باقة الشركات", "Company package"], plan: "annual", premium: true,
    pages: ["صفحات بلا حد", "Unlimited pages"], languages: ["عربي وإنجليزي", "Arabic and English"],
    revisions: ["3 تعديلات شهرياً", "3 revisions a month"],
    term: ["سنة، تُدفع مقدّماً وتُجدد سنوياً، بلا خيار شهري", "One year, paid upfront and renewed yearly, with no monthly option"],
    response: ["رد سريع بأولوية", "Fast priority reply"],
    delivery: ["14 يوماً", "14 days"],
    support: ["دعم فني بأولوية ورد سريع", "Priority technical support with a fast reply"],
    cardFeatures: {
      ar: [
        "تصميم وبناء الموقع بكل مميزات الباقة المتقدمة",
        "دعم فني بأولوية ورد سريع",
        "3 تعديلات شهرياً",
        "إحصائيات متقدمة وتقرير شهري مع توصيات",
        "حماية ونسخ احتياطي ومتابعة دائمة",
      ],
      en: [
        "Website design and build with every Advanced-package feature",
        "Priority technical support with a fast reply",
        "3 revisions a month",
        "Advanced statistics and a monthly report with recommendations",
        "Protection, backups and ongoing follow-up",
      ],
    },
    extraNote: {
      ar: "الدومين والاستضافة المحلية والبريد الرسمي (متاحة كإضافة بـ 4,500 ريال سنوياً)",
      en: "The domain, local hosting and official email (available as an add-on at 4,500 SAR a year)",
    },
    included: {
      ar: [
        "تصميم وبناء الموقع بكل مميزات الباقة المتقدمة",
        "دعم فني بأولوية ورد سريع طوال السنة",
        "3 تعديلات شهرياً",
        "إحصائيات متقدمة وتقرير شهري مع توصيات",
        "حماية ونسخ احتياطي ومتابعة دائمة",
      ],
      en: [
        "Website design and build with every Advanced-package feature",
        "Priority technical support with a fast reply for the year",
        "3 revisions a month",
        "Advanced statistics and a monthly report with recommendations",
        "Protection, backups and ongoing follow-up",
      ],
    },
    notIncluded: {
      ar: [
        "الدومين والاستضافة المحلية والبريد الرسمي (متاحة كإضافة بـ 4,500 ريال سنوياً)",
        "كتابة المحتوى وتصوير المنتجات",
        "رسوم بوابات الدفع وشركات الشحن إن طُلب ربطها",
      ],
      en: [
        "The domain, local hosting and official email (available as an add-on at 4,500 SAR a year)",
        "Content writing and product photography",
        "Payment gateway and shipping company fees if a connection is requested",
      ],
    },
  },
  // المتجر الإلكتروني
  { slug: "store-starter", cat: "store", level: 0, price: 8500, ar: "الأساسية", en: "Basic",
    languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["3 جولات تعديل بعد التسليم", "3 revision rounds after delivery"],
    delivery: ["أسبوعان", "2 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "store-growth", cat: "store", level: 1, price: 16500, ar: "المتوسطة", en: "Standard", featured: true, apps: true,
    languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["4 جولات تعديل بعد التسليم", "4 revision rounds after delivery"],
    delivery: ["5 أسابيع", "5 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "store-full", cat: "store", level: 2, price: 22500, ar: "المتكاملة", en: "Complete", apps: true,
    languages: ["عربي وإنجليزي", "Arabic and English"], revisions: ["5 جولات تعديل بعد التسليم", "5 revision rounds after delivery"],
    delivery: ["7 أسابيع", "7 weeks"], support: ["دعم فني بأولوية لمدة سنة", "Priority technical support for one year"] },
  // الموقع الخدمي مع التطبيق (المتكاملة حسب المتطلبات: عمود في جدول المقارنة، وليست باقة بسعر ثابت)
  { slug: "service-app-basic", cat: "service", level: 0, price: 10900, ar: "الأساسية", en: "Basic", apps: true,
    revisions: ["4 جولات تعديل بعد التسليم", "4 revision rounds after delivery"], delivery: ["4 أسابيع", "4 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "service-app-pro", cat: "service", level: 1, price: 14900, ar: "المتوسطة", en: "Standard", apps: true, featured: true,
    revisions: ["4 جولات تعديل بعد التسليم", "4 revision rounds after delivery"], delivery: ["6 أسابيع", "6 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  // أنظمة إدارة الأعمال (مكتب محاماة أو أملاك): باقة واحدة بثلاثة مستويات
  { slug: "systems-basic", cat: "systems", level: 0, price: 7900, ar: "الأساسية", en: "Basic",
    languages: ["عربي ومن اليمين إلى اليسار", "Arabic, right to left"], revisions: ["4 جولات تعديل بعد التسليم", "4 revision rounds after delivery"],
    delivery: ["أسبوعان", "2 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "systems-pro", cat: "systems", level: 1, price: 12500, ar: "المتوسطة", en: "Standard", featured: true,
    languages: ["عربي ومن اليمين إلى اليسار", "Arabic, right to left"], revisions: ["4 جولات تعديل بعد التسليم", "4 revision rounds after delivery"],
    delivery: ["3 أسابيع", "3 weeks"], support: ["دعم فني لمدة سنة", "One year of technical support"] },
  { slug: "systems-advanced", cat: "systems", level: 2, price: 17300, ar: "المتقدمة", en: "Advanced", customFeatures: 2,
    languages: ["عربي ومن اليمين إلى اليسار", "Arabic, right to left"], revisions: ["5 جولات تعديل بعد التسليم", "5 revision rounds after delivery"],
    delivery: ["5 أسابيع", "5 weeks"], support: ["دعم فني بأولوية لمدة سنة", "Priority technical support for one year"] },
  // باقة الدعم الفني السنوية للمتجر (من السنة الثانية، فالسنة الأولى مجانية مع كل متجر): باقة واحدة بكل مزايا الدعم الشامل السابق
  { slug: "support-annual", cat: "support", level: 0, price: 300, ar: "الدعم الفني السنوي", en: "Annual technical support",
    title: ["الدعم الفني السنوي", "Annual technical support"], featured: true,
    term: ["سنة، تُجدد سنوياً من السنة الثانية", "One year, renewed yearly from year two"],
    response: ["رد بأولوية في نفس اليوم", "Priority same-day response"], edits: ["5 تعديلات صغيرة شهرياً", "5 small edits a month"] },
].map((p) => ({ ...p, legacy: true }));

// ===== التخصص الحالي: المواقع الرسمية للشركات (ديسمبر 2026) =====
// باقتان: الاحترافية 4,800 والمميزة 7,300. الباقات السابقة تُقرأ للوثائق المحفوظة فقط.
export const SPECIALTY = {
  ar: "متخصصون في المواقع التعريفية — موقعك يعكس هويتك جيداً",
  en: "Specialists in introductory websites — a website that truly reflects your identity",
};

export const WA_NUMBER = "966555916989";

export const CATEGORIES = [
  {
    id: "intro",
    ar: "الموقع الرسمي",
    en: "Official website",
    leadAr: "باقة الانطلاقة بـ 320 ريال. السعر ثابت ويُدفع مرة واحدة.",
    leadEn: "Launch package for 320 SAR. The price is fixed and paid once.",
    compareRows: [
      { ar: "الصفحات", en: "Pages", values: { "website-official-pro": ["حتى 6 صفحات", "Up to 6 pages"], "website-premium": ["حتى 12 صفحة بأقسام تناسب نشاط الشركة", "Up to 12 pages with sections tailored to the business"] } },
      { ar: "اللغات", en: "Languages", values: { "website-official-pro": ["عربي + إنجليزي", "Arabic + English"], "website-premium": ["عربي + إنجليزي", "Arabic + English"] } },
      { ar: "التصميم", en: "Design", values: { "website-official-pro": ["تصميم مخصص بهوية الشركة", "Custom design matching the company brand"], "website-premium": ["تصميم مخصص بهوية الشركة", "Custom design matching the company brand"] } },
      { ar: "لوحة تحكم", en: "Admin dashboard", yes: ["website-official-pro", "website-premium"] },
      { ar: "إيميل رسمي باسم الدومين", en: "Official domain email", values: { "website-official-pro": ["إيميل رسمي واحد", "1 official company email"], "website-premium": ["حتى 5 إيميلات رسمية", "Up to 5 official company emails"] } },
      { ar: "الظهور في قوقل", en: "Google visibility", values: { "website-official-pro": ["تهيئة SEO أساسية", "Basic SEO"], "website-premium": ["SEO متقدم وربط ملف النشاط على خرائط قوقل", "Advanced SEO and a Google Maps listing linked to the site"] } },
      { ar: "دومين واستضافة للسنة الأولى", en: "Domain and hosting for the first year", yes: ["website-official-pro", "website-premium"] },
      { ar: "نموذج طلب عرض سعر أو حجز", en: "Quote-request or booking form", yes: ["website-premium"] },
      { ar: "كتابة محتوى احترافي عربي وإنجليزي", en: "Professional Arabic and English content writing", yes: ["website-premium"] },
      { ar: "التعديلات بعد التسليم", en: "Revisions after delivery", values: { "website-official-pro": ["جولتا تعديل", "2 revision rounds"], "website-premium": ["5 جولات تعديل", "5 revision rounds"] } },
      { ar: "الدعم بعد التسليم", en: "Support after delivery", values: { "website-official-pro": ["شهر واحد", "1 month"], "website-premium": ["3 أشهر مع تسليم بأولوية", "3 months and priority delivery"] } },
    ],
    // [المستوى الذي تبدأ منه الميزة، عربي، إنجليزي] — للتوافق مع قراءة المزايا التراكمية
    features: [
      [0, "موقع رسمي عربي وإنجليزي بتصميم مخصص بهوية الشركة", "Official bilingual website with custom design matching the company brand"],
      [0, "حتى 6 صفحات", "Up to 6 pages"],
      [0, "لوحة تحكم", "Admin dashboard"],
      [0, "إيميل رسمي واحد للشركة", "1 official company email"],
      [0, "تهيئة SEO أساسية", "Basic SEO"],
      [0, "دومين واستضافة للسنة الأولى", "Domain and hosting included for the first year"],
      [0, "جولتا تعديل بعد التسليم", "2 revision rounds after delivery"],
      [0, "دعم لمدة شهر", "1 month of support"],
      [1, "حتى 12 صفحة بأقسام تناسب نشاط الشركة", "Up to 12 pages with sections tailored to the business activity"],
      [1, "حتى 5 إيميلات رسمية للشركة", "Up to 5 official company emails"],
      [1, "تهيئة SEO متقدمة وربط ملف النشاط على خرائط قوقل بالموقع", "Advanced SEO and a Google Maps business listing linked to the site"],
      [1, "نموذج طلب عرض سعر أو حجز يصل إلى البريد", "Quote-request or booking form delivered to email"],
      [1, "كتابة محتوى احترافي بالعربية والإنجليزية", "Professional content writing in Arabic and English"],
      [1, "5 جولات تعديل بعد التسليم", "5 revision rounds after delivery"],
      [1, "دعم لمدة 3 أشهر وتسليم بأولوية", "3 months of support and priority delivery"],
    ],
  },
];

const PRO_FEATURES = {
  ar: ["تصميم مخصص يعكس هوية شركتك (عربي وإنجليزي)", "لوحة تحكم كاملة للمحتوى والهوية", "صفحات المقالات", "ضبط SEO وربط قوقل وإحصائيات الزوار", "استضافة مجانية ودومين مجاني لأول سنة", "زر واتساب للتواصل المباشر ونموذج تواصل وخرائط", "تسليم أولي خلال ساعات بعد استلام المحتوى", "3 تعديلات بعد التسليم"],
  en: ["Custom design that reflects your company identity (Arabic and English)", "Full dashboard for content and identity", "Articles pages", "SEO setup, Google integration and visitor statistics", "Free hosting and a free domain for the first year", "WhatsApp button for direct contact, a contact form and maps", "Initial delivery within hours after receiving the content", "3 revisions after delivery"],
};
const COMPLETE_FEATURES = {
  ar: ["كل مميزات الباقة الاحترافية", "بريد إلكتروني داخلي داخل لوحة التحكم", "صلاحيات الموظفين", "دعم فني مجاني لمدة سنة", "3 تعديلات بعد التسليم"],
  en: ["Everything in the Professional package", "Internal email inside the dashboard", "Staff permissions", "One year of free technical support", "3 revisions after delivery"],
};
const PRO_NOT_INCLUDED = {
  ar: ["البريد الداخلي وصلاحيات الموظفين غير مشمولين", "الدعم الفني السنوي غير مشمول"],
  en: ["Internal email and staff permissions are not included", "The yearly technical support is not included"],
};
const COMPLETE_NOT_INCLUDED = {
  ar: ["المحتوى والهوية: جزئي فقط"],
  en: ["Content and identity: partial only"],
};

const INDIVIDUALS_FEATURES = {
  ar: [
    "صفحة تعريفية واحدة فقط",
    "لغة واحدة (عربي أو إنجليزي)",
    "تصميم بقالب جاهز مرتب",
    "دومين واستضافة مجانية للسنة الأولى",
    "زر تواصل واتساب مباشر",
    "ظهور أساسي في قوقل",
    "تعديل واحد فقط بعد التسليم",
  ],
  en: [
    "Single introductory page only",
    "One language: Arabic or English",
    "Clean ready-made template design",
    "Free domain and hosting for the first year",
    "Direct WhatsApp contact button",
    "Basic Google indexing",
    "One revision only after delivery",
  ],
};
const INDIVIDUALS_EXCLUDED = {
  ar: ["بدون لوحة تحكم", "بدون إيميل رسمي باسم الدومين"],
  en: ["No admin dashboard", "No official domain email"],
};
const COMPANY_FEATURES = {
  ar: [
    "موقع رسمي متكامل بعدة أقسام وصفحات",
    "لغتان: عربي + إنجليزي",
    "تصميم مخصص بهوية شركتك",
    "لوحة تحكم لتعديل النصوص والصور",
    "ربط إيميل رسمي باسم الشركة",
    "تهيئة كاملة لمحركات البحث (SEO)",
    "دومين واستضافة مجانية للسنة الأولى",
    "تعديلات مرنة وأولوية في الدعم",
  ],
  en: [
    "Complete multi-section official website",
    "Bilingual: Arabic + English",
    "Custom design tailored to your brand identity",
    "Admin dashboard to edit text and images",
    "Official company email setup",
    "Full SEO setup for Google visibility",
    "Free domain and hosting for the first year",
    "Flexible revisions and priority support",
  ],
};

const PROFESSIONAL_FEATURES = {
  ar: [
    "موقع رسمي عربي وإنجليزي بتصميم مخصص يطابق هوية الشركة",
    "حتى 6 صفحات",
    "لوحة تحكم",
    "إيميل رسمي واحد للشركة",
    "تهيئة SEO أساسية",
    "دومين واستضافة مشمولان للسنة الأولى",
    "جولتا تعديل بعد التسليم",
    "دعم لمدة شهر",
  ],
  en: [
    "Official bilingual website (Arabic + English) with custom design matching the company brand",
    "Up to 6 pages",
    "Admin dashboard",
    "1 official company email",
    "Basic SEO",
    "Domain and hosting included for the first year",
    "2 revision rounds after delivery",
    "1 month of support",
  ],
};
const PREMIUM_FEATURES = {
  ar: [
    "كل ما في الباقة الاحترافية، بما فيه الدومين والاستضافة للسنة الأولى",
    "حتى 12 صفحة بأقسام تناسب نشاط الشركة",
    "حتى 5 إيميلات رسمية للشركة",
    "تهيئة SEO متقدمة وربط ملف النشاط على خرائط قوقل بالموقع",
    "نموذج طلب عرض سعر أو حجز يصل إلى البريد",
    "كتابة محتوى احترافي بالعربية والإنجليزية",
    "5 جولات تعديل بعد التسليم",
    "دعم لمدة 3 أشهر وتسليم بأولوية",
  ],
  en: [
    "Everything in Professional, including domain and hosting for the first year",
    "Up to 12 pages with sections tailored to the business activity",
    "Up to 5 official company emails",
    "Advanced SEO and a Google Maps business listing linked to the site",
    "Quote-request or booking form delivered to email",
    "Professional content writing in Arabic and English",
    "5 revision rounds after delivery",
    "3 months of support and priority delivery",
  ],
};
const PROFESSIONAL_NOT_INCLUDED = {
  ar: ["كتابة المحتوى الاحترافية غير مشمولة", "نموذج طلب عرض السعر أو الحجز غير مشمول", "تهيئة SEO المتقدمة وربط خرائط قوقل غير مشمولين", "أكثر من 6 صفحات أو أكثر من إيميل رسمي واحد غير مشمول", "تجديد الدومين والاستضافة من السنة الثانية على العميل"],
  en: ["Professional content writing is not included", "The quote-request or booking form is not included", "Advanced SEO and Google Maps listing are not included", "More than 6 pages or more than 1 official email is not included", "Domain and hosting renewal from the second year is on the client"],
};
const PREMIUM_NOT_INCLUDED = {
  ar: ["أكثر من 12 صفحة غير مشمول", "أكثر من 5 إيميلات رسمية غير مشمول", "تجديد الدومين والاستضافة من السنة الثانية على العميل"],
  en: ["More than 12 pages is not included", "More than 5 official emails is not included", "Domain and hosting renewal from the second year is on the client"],
};

const LAUNCH_FEATURES = {
  ar: [
    "موقع بتصميم جذاب بالعربي والإنجليزي (حتى 3 صفحات)",
    "لوحة تحكم تعدّل منها محتواك",
    "تهيئة لمحركات البحث (SEO)",
    "ربط إيميل رسمي باسم نشاطك",
    "زر واتساب ونموذج تواصل وخرائط قوقل",
    "الاستضافة والدومين لأول سنة",
    "جولة تعديل واحدة",
    "تسليم خلال 5 أيام",
  ],
  en: [
    "Attractive website in Arabic and English (up to 3 pages)",
    "Dashboard to edit your content",
    "Search engine optimization (SEO)",
    "Official email linked to your business name",
    "WhatsApp button, contact form, and Google Maps",
    "Hosting and domain for the first year",
    "One revision round",
    "Delivery within 5 days",
  ],
};

export const SERVICE_PACKAGES = [
  { slug: "launch", cat: "intro", level: 0, price: 320, ar: "الانطلاقة", en: "Launch",
    title: ["باقة الانطلاقة", "Launch package"],
    subtitle: ["موقع بتصميم جذاب بالعربي والإنجليزي حتى 3 صفحات", "An attractive website in Arabic and English, up to 3 pages"],
    languages: ["عربي + إنجليزي", "Arabic + English"],
    pages: ["حتى 3 صفحات", "Up to 3 pages"],
    hosting: ["الاستضافة والدومين لأول سنة", "Hosting and domain for the first year"],
    revisions: ["جولة تعديل واحدة", "One revision round"],
    delivery: ["تسليم خلال 5 أيام", "Delivery within 5 days"],
    support: ["لوحة تحكم وإيميل رسمي", "Dashboard and official email"],
    waText: { ar: "السلام عليكم، أرغب في باقة الانطلاقة", en: "Hello, I would like the Launch package" },
    cardFeatures: LAUNCH_FEATURES,
    included: LAUNCH_FEATURES,
    notIncluded: { ar: ["تجديد الدومين والاستضافة من السنة الثانية على العميل"], en: ["Domain and hosting renewal from the second year is on the client"] } },
];

const BASIC_FEATURES = {
  ar: ["موقع رسمي باللغة العربية", "ضبط SEO وربط قوقل", "لوحة تحكم لإدارة الموقع", "استضافة مجانية", "دومين مجاني لأول سنة", "زر واتساب للتواصل المباشر", "تسليم أولي خلال ساعات بعد استلام المحتوى", "تعديل واحد بعد التسليم"],
  en: ["Official website in Arabic", "SEO setup and Google integration", "Dashboard to manage the website", "Free hosting", "Free domain for the first year", "WhatsApp button for direct contact", "Initial delivery within hours after receiving the content", "One revision after delivery"],
};
const BUSINESS_FEATURES = {
  ar: ["كل مميزات الأساسية: SEO ولوحة تحكم واستضافة ودومين مجانيين وزر واتساب", "الموقع بالعربي والإنجليزي", "نموذج تواصل وخرائط", "تعديلان بعد التسليم"],
  en: ["Everything in Basic: SEO, dashboard, free hosting and domain, and WhatsApp button", "The website in Arabic and English", "Contact form and maps", "Two revisions after delivery"],
};
const BASIC_NOT_INCLUDED = {
  ar: ["اللغة الإنجليزية غير مشمولة", "تجديد الدومين من السنة الثانية على العميل", "التصميم المخصص والمقالات غير مشمولين", "البريد الداخلي وصلاحيات الموظفين غير مشمولين"],
  en: ["English is not included", "Domain renewal from the second year is on the client", "Custom design and articles pages are not included", "Internal email and staff permissions are not included"],
};
const BUSINESS_NOT_INCLUDED = {
  ar: ["التصميم المخصص والمقالات غير مشمولين", "البريد الداخلي وصلاحيات الموظفين غير مشمولين"],
  en: ["Custom design and articles pages are not included", "Internal email and staff permissions are not included"],
};
// الباقات المُزالة (الأفراد 320، والشركات 2,300، والأساسية 1,500 والأعمال 2,300، ثم الاحترافية 3,900 والمتكاملة 4,800): تُقرأ فقط للوثائق المحفوظة، وروابط صفحاتها تحوّل إلى /packages
export const REMOVED_PACKAGES = [
  { slug: "website-official-pro", cat: "intro", level: 0, price: 4800, ar: "الاحترافية", en: "Professional",
    title: ["الباقة الاحترافية", "Professional Package"],
    waText: { ar: "السلام عليكم، أرغب في الباقة الاحترافية (4,800 ريال)", en: "Hello, I would like the Professional Package (4,800 SAR)" },
    cardFeatures: PROFESSIONAL_FEATURES, included: PROFESSIONAL_FEATURES, notIncluded: PROFESSIONAL_NOT_INCLUDED },
  { slug: "website-premium", cat: "intro", level: 1, price: 7300, featured: true, ar: "المميزة", en: "Premium",
    title: ["الباقة المميزة", "Premium Package"],
    badge: ["الأكثر طلباً للشركات", "Most chosen by companies"],
    waText: { ar: "السلام عليكم، أرغب في الباقة المميزة (7,300 ريال)", en: "Hello, I would like the Premium Package (7,300 SAR)" },
    cardFeatures: PREMIUM_FEATURES, included: PREMIUM_FEATURES, notIncluded: PREMIUM_NOT_INCLUDED },
  { slug: "website-company", cat: "intro", level: 1, price: 2300, featured: true, ar: "الشركات والمؤسسات", en: "Companies & Establishments",
    title: ["باقة الشركات والمؤسسات", "Companies & Establishments Package"],
    subtitle: ["موقع رسمي متكامل يعكس هوية شركتك ومؤسستك", "Complete official website reflecting your company identity"],
    badge: ["مخصصة للشركات والمؤسسات", "Built for Companies & Establishments"],
    languages: ["عربي + إنجليزي", "Arabic + English"],
    pages: ["موقع رسمي متكامل بعدة أقسام وصفحات", "Complete multi-section official website"],
    hosting: ["دومين واستضافة مجانية للسنة الأولى", "Free domain and hosting for the first year"],
    revisions: ["تعديلات مرنة وأولوية في الدعم", "Flexible revisions and priority support"],
    delivery: ["تسليم أولي خلال ساعات بعد استلام المحتوى", "Initial delivery within hours after receiving the content"],
    support: ["أولوية في الدعم", "Priority support"],
    waText: { ar: "السلام عليكم، أرغب في باقة الشركات (2,300 ريال)", en: "Hello, I would like the Companies Package (2,300 SAR)" },
    cardFeatures: COMPANY_FEATURES,
    included: COMPANY_FEATURES,
    notIncluded: { ar: ["المحتوى والهوية: جزئي فقط"], en: ["Content and identity: partial only"] } },

  { slug: "website-introductory", cat: "intro", level: 0, price: 320, ar: "الأفراد", en: "Individuals",
    title: ["باقة الأفراد", "Individuals Package"],
    subtitle: ["مناسبة لملف شخصي أو سيرة ذاتية أو مستقلين فقط", "For personal profiles, CVs, and freelancers only"],
    languages: ["لغة واحدة (عربي أو إنجليزي)", "One language: Arabic or English"],
    pages: ["صفحة تعريفية واحدة فقط", "Single introductory page only"],
    hosting: ["دومين واستضافة مجانية للسنة الأولى", "Free domain and hosting for the first year"],
    revisions: ["تعديل واحد فقط بعد التسليم", "One revision only after delivery"],
    delivery: ["تسليم أولي خلال ساعات بعد استلام المحتوى", "Initial delivery within hours after receiving the content"],
    support: ["تحديثات أمنية مستمرة", "Continuous security updates"],
    waText: { ar: "السلام عليكم، أرغب في باقة الأفراد (320 ريال)", en: "Hello, I would like the Individuals Package (320 SAR)" },
    cardFeatures: INDIVIDUALS_FEATURES,
    cardExcluded: INDIVIDUALS_EXCLUDED,
    included: INDIVIDUALS_FEATURES, notIncluded: INDIVIDUALS_EXCLUDED },

  { slug: "website-professional", cat: "intro", level: 2, price: 3900, featured: true, ar: "الاحترافية", en: "Professional",
    title: ["الباقة الاحترافية", "Professional package"],
    languages: ["عربي وإنجليزي", "Arabic and English"],
    hosting: ["استضافة مجانية ودومين مجاني لأول سنة", "Free hosting and a free domain for the first year"],
    revisions: ["3 تعديلات بعد التسليم", "3 revisions after delivery"],
    delivery: ["تسليم أولي خلال ساعات بعد استلام المحتوى", "Initial delivery within hours after receiving the content"],
    support: ["تحديثات أمنية مستمرة", "Continuous security updates"],
    cardFeatures: PRO_FEATURES,
    included: PRO_FEATURES, notIncluded: PRO_NOT_INCLUDED },
  { slug: "website-integrated", cat: "intro", level: 3, price: 4800, ar: "المتكاملة", en: "Complete",
    title: ["الباقة المتكاملة", "Complete package"],
    languages: ["عربي وإنجليزي", "Arabic and English"],
    hosting: ["استضافة مجانية ودومين مجاني لأول سنة", "Free hosting and a free domain for the first year"],
    revisions: ["3 تعديلات بعد التسليم", "3 revisions after delivery"],
    delivery: ["تسليم أولي خلال ساعات بعد استلام المحتوى", "Initial delivery within hours after receiving the content"],
    support: ["دعم فني مجاني لمدة سنة", "One year of free technical support"],
    cardFeatures: COMPLETE_FEATURES,
    included: COMPLETE_FEATURES, notIncluded: COMPLETE_NOT_INCLUDED },
  { slug: "website-arabic", cat: "intro", level: 0, price: 1500, ar: "الأساسية", en: "Basic",
    title: ["الباقة الأساسية", "Basic package"],
    languages: ["عربي فقط", "Arabic only"],
    hosting: ["استضافة ودومين مجانيان لأول سنة", "Free hosting and domain for the first year"],
    revisions: ["تعديل واحد بعد التسليم", "One revision after delivery"],
    delivery: ["تسليم أولي خلال ساعات بعد استلام المحتوى", "Initial delivery within hours after receiving the content"],
    support: ["تحديثات أمنية مستمرة", "Continuous security updates"],
    cardFeatures: BASIC_FEATURES,
    included: BASIC_FEATURES, notIncluded: BASIC_NOT_INCLUDED },
  { slug: "website-business", cat: "intro", level: 1, price: 2300, ar: "الأعمال", en: "Business",
    title: ["باقة الأعمال", "Business package"],
    languages: ["عربي وإنجليزي", "Arabic and English"],
    hosting: ["استضافة مجانية", "Free hosting"],
    revisions: ["تعديلان بعد التسليم", "Two revisions after delivery"],
    delivery: ["تسليم أولي خلال ساعات بعد استلام المحتوى", "Initial delivery within hours after receiving the content"],
    support: ["تحديثات أمنية مستمرة", "Continuous security updates"],
    cardFeatures: BUSINESS_FEATURES,
    included: BUSINESS_FEATURES, notIncluded: BUSINESS_NOT_INCLUDED },
];

// لا توجد خدمات إضافية مُعلنة. الباقة الحالية تشمل ربط الإيميل الرسمي والاستضافة والدومين لأول سنة.
export const INTRO_ADDONS = [];
export const addonPriceLabel = (a, lang) =>
  a.price == null ? (lang === "en" ? a.priceEn : a.priceAr) : lang === "en" ? a.price.toLocaleString("en-US") + " SAR" : a.price.toLocaleString("en-US") + " ريال";
// بند خدمة إضافية في عرض السعر أو العقد
export function addonSection(id) {
  const a = INTRO_ADDONS.find((x) => x.id === id);
  if (!a || a.price == null) return null;
  return { title: "خدمة إضافية: " + a.ar, desc: a.descAr, qty: 1, price: a.price, note: "خدمة إضافية منفصلة عن الباقة", features: [a.descAr], tags: ["addon:" + a.id] };
}


// الباقة الجديدة المطابقة لكل باقة قديمة: صفحات الباقات القديمة تبقى على روابطها وتعرض الباقة الجديدة
const OLD_SLUGS = [
  "website-bilingual", "intro-basic", "intro-pro", "intro-advanced", "intro-complete",
  "store-no-apps", "online-store", "store-basic", "store-pro", "store-complete", "store-enterprise",
  "apps", "service-basic", "service-pro", "service-complete",
  "support-basic", "support-pro", "support-complete",
  "website-complete", "website-comprehensive", "property-management",
  "website-basic", "website-pro", "website-advanced", "website-companies",
  "store-starter", "store-growth", "store-full",
  "service-app-basic", "service-app-pro",
  "systems-basic", "systems-pro", "systems-advanced",
  "support-annual",
];
export const LEGACY_SLUG_MAP = Object.fromEntries(OLD_SLUGS.map((s) => [s, "launch"]));
// روابط الباقات المُزالة (والروابط القديمة التي كانت تعرضها) تحوّل إلى صفحة الباقات بدل 404
export const REMOVED_PACKAGE_SLUGS = new Set(REMOVED_PACKAGES.map((p) => p.slug));

// باقات الدعم: مشمول وغير مشمول وشروط الدفع
export const SUPPORT_INCLUDED = {
  ar: ["السنة الأولى من الدعم الفني مجانية مع كل متجر", "الباقة سنوية وتبدأ من السنة الثانية", "باقة واحدة بكل المزايا"],
  en: ["The first year of support is free with every store", "The package is yearly and starts from the second year", "One plan with every feature"],
};
export const SUPPORT_NOT_INCLUDED = {
  ar: ["الميزات الجديدة تُسعّر بشكل منفصل", "رسوم بوابات الدفع وشركات الشحن", "رسوم حسابات المطوّرين في آبل وقوقل"],
  en: ["New features are quoted separately", "Payment gateway and shipping company fees", "Apple and Google developer account fees"],
};
export const SUPPORT_TERMS = {
  ar: "الدفع مقدّم سنوياً. إذا تأخر السداد يتوقف الدعم بعد 7 أيام، ويتوقف المتجر بعد 15 يوماً.",
  en: "Paid upfront every year. If payment is late, support stops after 7 days and the store stops after 15 days.",
};

// باقة سنوية بعقد سنة (باقة الشركات)، وليست تجديد دعم المتجر من السنة الثانية
export function isAnnualPlan(p) {
  const pkg = typeof p === "string" ? packageForDoc(p) : p;
  return pkg?.plan === "annual";
}
export function isYearly(p) {
  const pkg = typeof p === "string" ? packageForDoc(p) : p;
  return !!(pkg && (pkg.plan === "annual" || categoryOf(pkg)?.yearly));
}

// إضافة اختيارية لباقة الشركات: بند مستقل في عرض السعر والعقد والفاتورة، بلا خصم وبلا دفع شهري
export const LOCAL_HOSTING_ADDON = {
  id: "local-hosting-email",
  price: 4500,
  ar: "الدومين والاستضافة المحلية والبريد الرسمي",
  en: "Domain, local hosting and official email",
  desc: {
    ar: "الدومين، والاستضافة المحلية داخل السعودية، وإعداد البريد الرسمي (Google Workspace). تُدفع سنوياً مقدّماً، بلا خيار شهري.",
    en: "The domain, local hosting inside Saudi Arabia, and official email setup (Google Workspace). Paid yearly upfront, with no monthly option.",
  },
  features: {
    ar: ["الدومين", "استضافة محلية داخل السعودية", "إعداد البريد الرسمي على Google Workspace"],
    en: ["Domain", "Local hosting inside Saudi Arabia", "Official email setup on Google Workspace"],
  },
};
export function localHostingSection() {
  return {
    title: LOCAL_HOSTING_ADDON.ar,
    desc: LOCAL_HOSTING_ADDON.desc.ar,
    qty: 1,
    price: LOCAL_HOSTING_ADDON.price,
    note: "مدة الخدمة: سنة، تُدفع مقدّماً مع الباقة، بلا خيار شهري",
    features: [...LOCAL_HOSTING_ADDON.features.ar],
    tags: [LOCAL_HOSTING_ADDON.id, "annual-upfront"],
  };
}
// وحدة السعر: «ريال مرة واحدة» أو «ريال سنوياً»
export function priceUnit(p, lang) {
  const y = isYearly(p);
  if (lang === "en") return y ? "SAR a year" : "SAR one-time";
  return y ? "ريال سنوياً" : "ريال مرة واحدة";
}
export function packageIncluded(p, lang) {
  const pkg = typeof p === "string" ? packageForDoc(p) : p;
  const L = lang === "en" ? "en" : "ar";
  if (pkg?.included) return pkg.included[L];
  return (isYearly(pkg) ? SUPPORT_INCLUDED : ALWAYS_INCLUDED)[L];
}
export function packageNotIncluded(p, lang) {
  const pkg = typeof p === "string" ? packageForDoc(p) : p;
  const L = lang === "en" ? "en" : "ar";
  if (pkg?.notIncluded) return pkg.notIncluded[L];
  return (isYearly(pkg) ? SUPPORT_NOT_INCLUDED : NOT_INCLUDED)[L];
}
// الخدمات التي تظهر في «الباقات التفصيلية» (الدعم يظهر في قسمه الخاص)
export const BUILD_CATEGORIES = CATEGORIES.filter((c) => !c.yearly);

export const PACKAGE_SLUGS = SERVICE_PACKAGES.map((p) => p.slug);
// كل الروابط التي تعمل في الموقع: الباقات الحالية + الروابط القديمة (تعرض الباقة الجديدة)
export const ROUTABLE_SLUGS = [...PACKAGE_SLUGS, ...REMOVED_PACKAGE_SLUGS, ...Object.keys(LEGACY_SLUG_MAP)];
export const categoryOf = (p) => CATEGORIES.find((c) => c.id === p.cat) || RETIRED_CATEGORIES.find((c) => c.id === p.cat) || LEGACY_CATEGORIES.find((c) => c.id === p.cat);
// الباقة الحالية فقط (للصفحات والقوائم)؛ الباقة القديمة تُقرأ بـ packageForDoc
export const packageBySlug = (slug) => SERVICE_PACKAGES.find((p) => p.slug === slug) || null;
// الباقة كما حُفظت في وثيقة قديمة (قد تكون باقة قديمة متعددة المستويات)
export const packageForDoc = (slug) => packageBySlug(slug) || REMOVED_PACKAGES.find((p) => p.slug === slug) || RETIRED_PACKAGES.find((p) => p.slug === slug) || LEGACY_PACKAGES.find((p) => p.slug === slug) || null;
// صفحة الباقة لأي رابط: { pkg: الباقة الحالية، from: الرابط القديم أو "" }
export function resolvePackageRoute(slug) {
  const direct = packageBySlug(slug);
  if (direct) return { pkg: direct, from: "" };
  const to = LEGACY_SLUG_MAP[slug];
  return to ? { pkg: packageBySlug(to), from: slug } : null;
}
export const packagesIn = (cat) => SERVICE_PACKAGES.filter((p) => p.cat === cat);
export const formatPrice = (n) => Number(n).toLocaleString("en-US");
export const packagePath = (p, lang) => `${lang === "en" ? "/en" : ""}/packages/${typeof p === "string" ? p : p.slug}`;
// رقم النسخة يكسر الكاش عند تغيير الأسعار في الصور
export const PACKAGE_IMAGE_VERSION = "13";
export const packageImage = (p, ext = "png") => `/images/packages/${typeof p === "string" ? p : p.slug}.${ext}?v=${PACKAGE_IMAGE_VERSION}`;
export const startsFrom = (cat) => Math.min(...packagesIn(cat).map((p) => p.price));

// الاسم الكامل: «الموقع التعريفي: الباقة الأساسية»
export function packageTitle(p, lang) {
  if (p.title) return p.title[lang === "en" ? 1 : 0];
  const c = categoryOf(p);
  if (lang === "en") return `${c.en}: ${p.en}${/package|support/i.test(p.en) ? "" : " package"}`;
  const name = /^(المتجر|الدعم)/.test(p.ar) ? p.ar : `الباقة ${p.ar}`;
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
  if (p.hosting) rows.push([en ? "Hosting" : "الاستضافة", p.hosting[i]]);
  if (p.revisions) rows.push([en ? "Revisions" : "التعديلات", p.revisions[i]]);
  if (p.term) rows.push([en ? "Term" : "مدة الباقة", p.term[i]]);
  if (p.response) rows.push([en ? "Response time" : "سرعة الرد", p.response[i]]);
  if (p.edits) rows.push([en ? "Small edits" : "التعديلات الصغيرة", p.edits[i]]);
  if (p.delivery) rows.push([en ? "Delivery" : "مدة التسليم", p.delivery[i]]);
  if (p.support) rows.push([en ? "Support" : "الدعم", p.support[i]]);
  return rows;
}

// يبني بنود عرض السعر أو العقد من الباقة نفسها (السعر والمواصفات الكاملة والمشمول وغير المشمول والتسليم والدعم)
export function packageDocParts(slugOrPkg, { customFeatures = [] } = {}) {
  const p = typeof slugOrPkg === "string" ? packageForDoc(slugOrPkg) : slugOrPkg;
  if (!p) return null;
  const custom = (Array.isArray(customFeatures) ? customFeatures : String(customFeatures || "").split("\n"))
    .map((x) => String(x || "").trim())
    .filter(Boolean)
    .slice(0, p.customFeatures || 0);
  const title = packageTitle(p, "ar");
  const specs = packageSpecs(p, "ar");
  const yearly = isYearly(p);
  const annual = isAnnualPlan(p);
  const highlights = p.cardFeatures?.ar || [];
  const baseFeatures = [...highlights, ...packageFeatures(p, "ar").filter((f) => !highlights.includes(f))];
  const features = [...baseFeatures, ...(yearly ? [] : (p.included ? p.included.ar : ALWAYS_INCLUDED.ar)).filter((f) => !baseFeatures.includes(f))];
  const section = {
    title,
    desc: annual
      ? `باقة «${p.ar}» بسعر ${formatPrice(p.price)} ريال سنوياً تُدفع مقدّماً، بلا خيار شهري. تشمل تصميم وبناء الموقع بكل مميزات الباقة المتقدمة، ويُسلَّم الموقع خلال ${p.delivery[0]}، ثم يستمر الدعم والتعديلات والمتابعة طوال السنة.`
      : yearly
      ? `باقة «${p.ar}» السنوية بسعر ${formatPrice(p.price)} ريال سنوياً تُدفع مقدّماً، وتبدأ من السنة الثانية لأن السنة الأولى من الدعم مجانية مع المتجر، بالمواصفات المذكورة في ملحق هذه الوثيقة.`
      : `باقة «${p.ar}» من ${categoryOf(p).ar} بسعر ثابت يُدفع مرة واحدة، بالمواصفات المذكورة في ملحق هذه الوثيقة.`,
    qty: 1,
    price: p.price,
    note: yearly ? `مدة الباقة: ${p.term[0]}` : `مدة التسليم: ${p.delivery[0]}`,
    features,
    tags: [p.slug, ...(annual ? ["annual-upfront"] : [])],
  };
  const annex = [
    {
      title: `مواصفات الباقة: ${title}`,
      intro: `هذه المواصفات من صفحة الباقة على الموقع https://www.${SITE_DOMAIN}${packagePath(p)}`,
      points: [...specs.map(([k, v]) => `${k}: ${v}`), ...(p.revisions || p.edits ? [`تعريف التعديل: ${REVISION_NOTE.ar}`] : []), ...highlights.filter((h) => !packageFeatures(p, "ar").includes(h)), ...packageFeatures(p, "ar")],
    },
    { title: "مشمول في الباقة", intro: "", points: [...packageIncluded(p, "ar")] },
    { title: "غير مشمول في الباقة", intro: "", points: [...packageNotIncluded(p, "ar"), ...(p.apps ? [APP_REVIEW_NOTE.ar] : [])] },
    ...(annual
      ? [{ title: "شروط الدفع", intro: "", points: [`الدفع سنوي مقدّم بمبلغ ${formatPrice(p.price)} ريال، بلا خيار شهري. تتجدد الباقة سنوياً بنفس السعر ما لم يُتفق على غيره.`, `تسليم الموقع خلال ${p.delivery[0]} لا يغيّر مدة الباقة، ومدتها ${p.term[0]}.`] }]
      : yearly
        ? [{ title: "شروط الدفع", intro: "", points: [SUPPORT_TERMS.ar] }]
        : []),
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
    duration: yearly ? p.term[0] : p.delivery[0],
    support: annual
      ? [p.support[0], p.response[0], p.revisions[0], REVISION_NOTE.ar, `مدة الباقة: ${p.term[0]}`, `تسليم الموقع: ${p.delivery[0]}، ومدة التسليم لا تغيّر مدة الباقة السنوية.`]
      : yearly
      ? [p.response[0], ...(p.edits ? [p.edits[0], REVISION_NOTE.ar] : []), SUPPORT_TERMS.ar]
      : p.included
      ? [...(p.revisions ? [p.revisions[0], REVISION_NOTE.ar] : []), p.hosting ? p.hosting[0] : "", "تحديثات أمنية مستمرة"].filter(Boolean)
      : [p.support[0], ...(p.revisions ? [p.revisions[0], REVISION_NOTE.ar] : []), "تحديثات أمنية مستمرة خلال مدة الدعم"],
    annex,
    customFeatures: custom,
  };
}

// بطاقات الباقات الحالية في الرئيسية وصفحة الباقات: كل بطاقة تفتح صفحة الباقة المطابقة لها
export function cardPackageSlug(card) {
  const price = String(card?.price ?? "").replace(/\D/g, "");
  const name = String(card?.name || "");
  const byPrice = SERVICE_PACKAGES.find((p) => String(p.price) === price);
  if (byPrice) return byPrice.slug;
  if (/مميز|premium/i.test(name)) return "website-premium";
  if (/احتراف|professional/i.test(name)) return "website-official-pro";
  if (/شركات|مؤسسات|compan/i.test(name)) return "website-premium";
  if (/تعريفي|website|رسمي|official/i.test(name)) return "website-official-pro";
  return null;
}

export function packageWaHref(p, lang) {
  const pkg = typeof p === "string" ? packageBySlug(p) : p;
  const text = pkg?.waText?.[lang === "en" ? "en" : "ar"] || "";
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

// بطاقة الصفحة الرئيسية: أهم مواصفات الباقة الأساسية لكل خدمة، والتفاصيل الكاملة في صفحة الباقة
export function homeCardPoints(slug, lang) {
  const p = packageBySlug(slug);
  if (!p) return [];
  return packageFeatures(p, lang);
}
