// نصوص التصميم الجديد (مستوحى من قالب Lumen، رخصة MIT) للصفحة الرئيسية وصفحات الباقات.
// كل رقم أو اسم هنا حقيقي من الموقع. لا تُضاف خانات فارغة أو نصوص مؤقتة.
import { SERVICE_PACKAGES, INTRO_ADDONS, CATEGORIES, REVISION_NOTE, SPECIALTY } from "./service-packages.js";
import { PREVIOUS_WORK } from "./previous-work.js";

export const SBC_NO = "0000341941";
export const FL_NO = "FL-273857775";
export const fmt = (n) => Number(n).toLocaleString("en-US");
export const PKG = SERVICE_PACKAGES.find((p) => p.slug === "website-introductory");
// أسماء قديمة تبقى للتوافق مع أي استيراد سابق
export const PKG_PRO = PKG;
export const PKG_CP = PKG;
export const addon = (id) => INTRO_ADDONS.find((a) => a.id === id);
export const INTRO_FEATURES = CATEGORIES.find((c) => c.id === "intro")?.features || [];

const AR = {
  dir: "rtl",
  specialty: SPECIALTY.ar,
  scroll: "مرّر",
  nav: { cta: "اطلب عرض سعر", lang: "English", menu: "القائمة", close: "إغلاق" },
  hero: {
    status: "تواصل معنا 24 ساعة",
    statusAria: "تواصل معنا 24 ساعة عبر واتساب",
    pill: "موثّق",
    pillText: "المركز السعودي للأعمال · " + SBC_NO,
    ctaPackages: "شاهد الباقات",
    proofStrong: "وثيقة عمل حر " + FL_NO,
    proofText: "ممارس عمل حر مسجّل لدى وزارة الموارد البشرية",
    telemetry: [
      { label: "مواقع منشورة تعمل الآن", value: String(PREVIOUS_WORK.length), live: true },
      { label: "الباقة الكاملة المتكاملة", value: fmt(PKG.price), unit: "ريال مرة واحدة" },
      { label: "الموقع", value: "عربي وإنجليزي" },
      { label: "استضافة مجانية", value: "سنة كاملة" },
    ],
  },
  logos: "مواقع تعريفية أطلقناها وتعمل الآن",
  statement: {
    eyebrow: "لماذا المواقع التعريفية فقط",
    text: "موقعك أول ما يراه عميلك قبل أن يكلّمك. لذلك تخصصنا في المواقع التعريفية فقط، حتى {يعكس موقعك هويتك جيداً.}",
    name: "المطور حسن",
    role: "ممارس عمل حر مرخّص · الرياض",
  },
  stages: [
    { num: "01 / الكود", title: "كود نظيف، {سطراً بسطر.}", text: "نبني موقعك التعريفي بالكود ونتابعه بأنفسنا من الفكرة حتى الإطلاق، بتعامل مباشر بدون وسطاء.", chips: ["تصميم متجاوب", "تهيئة SEO", "عربي RTL", "English"] },
    { num: "02 / الهوية", title: "موقعك {يعكس هويتك.}", text: "ألوان نشاطك وشعاره وخطوطه في كل صفحة، يعرّف بك كما تحب أن يراك عملاؤك.", stat: ["1", "باقة كاملة متكاملة<br>بـ 320 ريال مرة واحدة"] },
    { num: "03 / الإطلاق", title: "إطلاق {واستضافة مجانية.}", text: "ننشر الموقع مع استضافة مجانية.", stat: ["1", "سنة استضافة مجانية<br>مع الباقة"] },
  ],
  hud: [
    [0, "index.html", "يُكتب الآن", "left:-4%;top:8%", true], [0, "dir", '="rtl"', "right:-2%;bottom:10%"],
    [1, "--brand", "#d4a84b", "left:2%;top:20%", true], [1, "font", "IBM Plex Sans Arabic", "right:0;top:42%"], [1, "logo.svg", "✓", "left:10%;bottom:14%"],
    [2, "deploy", "✓ نطاقك", "left:2%;top:14%", true], [2, "https", "مفعّل", "right:0;bottom:18%"],
  ],
  bento: {
    title: "كل ما يحتاجه {موقعك التعريفي.}",
    lead: "تصميم يعكس هويتك، ومتجاوب مع كل الأجهزة، ومهيّأ لمحركات البحث، مع استضافة مجانية.",
    identity: { kicker: "هوية نشاطك", h: "يعكس هويتك", p: "تصميم احترافي بألوان نشاطك وشعاره، يعرّف بك كما تحب أن يراك عملاؤك.", pages: ["الرئيسية", "من نحن", "الخدمات", "تواصل معنا"], pagesLabel: "صفحات تعرّف بنشاطك" },
    ring: { v: "3", s: "تعديلات بعد التسليم", h: "3 تعديلات بعد التسليم", p: "ثلاث جولات تعديل على المحتوى الموجود بعد التسليم." },
    devices: { hub: "موقعك", nodes: ["جوال", "تابلت", "كمبيوتر"], h: "متجاوب لكل الأجهزة", p: "يظهر بشكل مرتب على الجوال والتابلت والكمبيوتر." },
    code: { h: "كود سريع ونظيف", p: "صفحات تفتح بسرعة وتحافظ على زوّارك." },
    seo: { h: "تهيئة SEO", p: "أساسات قوية لظهور موقعك في نتائج البحث.", meta: ["أساسات SEO", "title · meta · schema"] },
    toggles: { h: "استضافة مجانية", p: "موقعك مستضاف مجاناً على استضافة عالمية سريعة وآمنة، مع زر واتساب ونموذج تواصل.", items: [["استضافة مجانية", true], ["زر واتساب", true], ["نموذج تواصل", true], ["النسخة الإنجليزية", false, true]] },
    price: { h: "سعر ثابت يُدفع مرة واحدة", p: "بدون اشتراك شهري للموقع، وتحديثات أمنية مستمرة.", of: "ريال · مرة واحدة", rows: [["استضافة سنة كاملة", "مجاناً"], ["التحديثات الأمنية", "مستمرة"]] },
  },
  console: {
    eyebrow: "عرض السعر والعقد",
    title: "عرض سعر وعقد {رسمي لكل مشروع.}",
    lead: "تعاملك معي واضح ومضمون من أول عرض سعر حتى التسليم، وكل وثيقة تقدر تتحقق منها بنفسك.",
    url: "hassandev.sa/doc",
    client: "[اسم العميل]",
    side: ["عرض السعر", "العقد", "الدفعات", "وثيقة العمل الحر", "التحقق من التوثيق"],
    sideLabel: "الباقة",
    h4: "عرض سعر", h4s: "نموذج توضيحي",
    tabs: ["الكاملة المتكاملة"],
    kpis: [["الباقة", "الكاملة المتكاملة", ""], ["السعر", fmt(PKG_PRO.price), "ريال مرة واحدة"], ["اللغات", "عربي وإنجليزي", ""], ["التسليم الأولي", "خلال ساعات", ""]],
    itemsTitle: "بنود العرض", itemsNote: "توافق عليها من جوالك",
    items: ["تصميم احترافي يعكس هوية نشاطك", "متجاوب مع الجوال والتابلت والكمبيوتر", "زر واتساب ونموذج تواصل", "تهيئة محركات البحث (SEO)"],
    th: ["البند", "الحالة", "السعر"],
    rows: [["استضافة مجانية", "مشمول", "—", false], ["لوحة تحكم لإدارة الموقع", "مشمول", "—", false], ["زر طلب عبر واتساب", "مشمول", "—", false]],
    f1: ["تمت الموافقة من الجوال", "ببصمة رقمية لا يتغيّر بعدها سعر ولا بند"],
    f2: ["مرتبط بوثيقة العمل الحر", FL_NO],
  },
  stats: {
    giant: "هويتك",
    items: [
      { n: PREVIOUS_WORK.length, p: "مواقع تعريفية منشورة وتعمل الآن" },
      { n: 1, p: "سنة استضافة مجانية" },
      { t: "ساعات", p: "تسليم أولي بعد استلام المحتوى" },
    ],
  },
  steps: { eyebrow: "طريقة العمل", title: "من الفكرة إلى الإطلاق {في أربع خطوات.}", step: "الخطوة" },
  pricing: {
    eyebrow: "الباقات والأسعار",
    title: "باقة واحدة كاملة، {وبسعر ثابت.}",
        pkgName: "موقع الشركات", pkgBadge: "الموصى بها",
    descs: ["موقع تعريفي كامل ومتكامل بالعربي والإنجليزي، مع لوحة تحكم وتهيئة SEO وشامل الاستضافة والدومين لأول سنة وربط إيميل رسمي."],
    once: "ريال · مرة واحدة",
    order: "اطلب الباقة عبر واتساب",
    consult: "اطلب استشارة عبر واتساب",
    details: "تفاصيل الباقة",
    leftName: "البريد والاستضافة المحلية", leftDesc: "خدمات إضافية منفصلة عن الباقة.", leftUnit: "ريال لكل خدمة",
    rightName: "لوحة التحكم والمحتوى", rightDesc: "تعدّل موقعك بنفسك.", rightUnit: "ريال · لوحة تحكم",
    partial: "المحتوى والهوية: جزئي فقط",
    ask: "اسأل عن الخدمة",
    note: REVISION_NOTE.ar,
  },
  faq: {
    eyebrow: "أسئلة شائعة",
    title: "أسئلة {تُسأل أولاً.}",
    lead: "عندك سؤال ثاني؟ راسلنا على واتساب ونرد عليك.",
    items: [
      ["كم سعر الموقع التعريفي؟", "الباقة الكاملة المتكاملة بـ " + fmt(PKG.price) + " ريال. السعر ثابت ويُدفع مرة واحدة."],
      ["هل الاستضافة مشمولة؟", "نعم، الباقة: شامل الاستضافة والدومين لأول سنة، مع ربط إيميل رسمي."],
      ["كم تعديل أحصل عليه بعد التسليم؟", "ثلاثة تعديلات بعد التسليم مع الباقة. " + REVISION_NOTE.ar],
      ["كم مدة التسليم؟", "مدة التسليم تُحدد في عرض السعر حسب حجم موقعك."],
      ["هل تكتبون المحتوى وتصممون الهوية؟", "نساعد في المحتوى والهوية بشكل جزئي فقط."],
      ["هل أقدر أعدّل الموقع بنفسي؟", "نعم، لوحة التحكم مشمولة في الباقة وتعدّل منها نصوص موقعك وصوره بنفسك."],
      ["هل التعامل رسمي؟", "نعم. لكل مشروع عرض سعر وعقد رسمي، مرتبط بوثيقة العمل الحر " + FL_NO + "، والموقع موثّق من المركز السعودي للأعمال برقم " + SBC_NO + "، والتحويل على حساب بنكي باسمي فقط."],
    ],
  },
  cta: { eyebrow: "جاهز نبدأ؟", title: "موقعك يعكس {هويتك جيداً.}", wa: "اطلب عرض سعر عبر واتساب", packages: "شاهد الباقات", small: "موثّق " + SBC_NO + " · وثيقة عمل حر " + FL_NO },
  footer: { desc: "تصميم مواقع تعريفية تعكس هوية نشاطك.", status: "موثّق من المركز السعودي للأعمال", site: "الموقع", packages: "الباقات", contact: "تواصل", trust: "التوثيق", wa: "واتساب", call: "اتصال", contactPage: "صفحة التواصل", verify: "تحقق من التوثيق", cert: "شهادة التوثيق (PDF)", addons: "الخدمات الإضافية", wordmark: "hassandev", rights: "جميع الحقوق محفوظة" },
  page: { home: "الرئيسية", packages: "الباقات", packagesH1: "الباقات والأسعار", addonsTitle: "خدمات {إضافية.}", addonsLead: "خدمات منفصلة عن الباقات، تضيفها لموقعك عند الحاجة.", specs: "المواصفات", features: "المواصفات الكاملة", included: "مشمول", notIncluded: "غير مشمول", moved: "نتخصص الآن في المواقع التعريفية فقط، وهذا الرابط يعرض الباقة التالية:", contact: "تواصل معنا", allPackages: "كل الباقات" },
};

const EN = {
  dir: "ltr",
  specialty: SPECIALTY.en,
  scroll: "Scroll",
  nav: { cta: "Get a quote", lang: "العربية", menu: "Menu", close: "Close" },
  hero: {
    status: "Contact Us 24/7",
    statusAria: "Contact Us 24/7 on WhatsApp",
    pill: "Verified",
    pillText: "Saudi Business Center · " + SBC_NO,
    ctaPackages: "See the packages",
    proofStrong: "Freelance license " + FL_NO,
    proofText: "Registered freelancer with the Ministry of Human Resources",
    telemetry: [
      { label: "Live websites running now", value: String(PREVIOUS_WORK.length), live: true },
      { label: "Complete all-inclusive package", value: fmt(PKG.price), unit: "SAR one-time" },
      { label: "Website", value: "Arabic and English" },
      { label: "Free hosting", value: "A full year" },
    ],
  },
  logos: "Introductory websites we launched, live now",
  statement: {
    eyebrow: "Why introductory websites only",
    text: "Your website is the first thing a client sees before they call you. So we specialize in introductory websites only, so that {your website truly reflects your identity.}",
    name: "Developer Hassan",
    role: "Licensed freelancer · Riyadh",
  },
  stages: [
    { num: "01 / Code", title: "Clean code, {line by line.}", text: "We build your introductory website in code and follow it ourselves from idea to launch, working with you directly with no middlemen.", chips: ["Responsive design", "SEO setup", "Arabic RTL", "English"] },
    { num: "02 / Identity", title: "A site that {reflects you.}", text: "Your colors, logo and fonts on every page, presenting you the way you want your clients to see you.", stat: ["1", "Complete all-inclusive package<br>for 320 SAR, one-time"] },
    { num: "03 / Launch", title: "Launch with {free hosting.}", text: "We publish the site with free hosting.", stat: ["1", "year of free hosting<br>with the package"] },
  ],
  hud: [
    [0, "index.html", "writing now", "left:-4%;top:8%", true], [0, "dir", '="ltr"', "right:-2%;bottom:10%"],
    [1, "--brand", "#d4a84b", "left:2%;top:20%", true], [1, "font", "Geist", "right:0;top:42%"], [1, "logo.svg", "✓", "left:10%;bottom:14%"],
    [2, "deploy", "✓ your domain", "left:2%;top:14%", true], [2, "https", "on", "right:0;bottom:18%"],
  ],
  bento: {
    title: "Everything your {introductory website needs.}",
    lead: "A design that reflects your identity, responsive on every device, SEO-ready, with free hosting.",
    identity: { kicker: "Your identity", h: "Reflects your identity", p: "A professional design in your colors and logo, presenting you the way you want clients to see you.", pages: ["Home", "About", "Services", "Contact"], pagesLabel: "Pages that present your business" },
    ring: { v: "3", s: "revisions after delivery", h: "3 revisions after delivery", p: "Three rounds of changes to existing content after delivery." },
    devices: { hub: "Your site", nodes: ["Mobile", "Tablet", "Desktop"], h: "Responsive on every device", p: "Looks right on mobile, tablet and desktop." },
    code: { h: "Fast, clean code", p: "Pages that load fast and keep your visitors." },
    seo: { h: "SEO setup", p: "Strong foundations for showing up in search results.", meta: ["SEO foundations", "title · meta · schema"] },
    toggles: { h: "Free hosting", p: "Your site is hosted free on fast, secure global hosting, with a WhatsApp button and a contact form.", items: [["Free hosting", true], ["WhatsApp button", true], ["Contact form", true], ["English version", false, true]] },
    price: { h: "A fixed price, paid once", p: "No monthly fee for the website, with continuous security updates.", of: "SAR · one-time", rows: [["A full year of hosting", "Free"], ["Security updates", "Continuous"]] },
  },
  console: {
    eyebrow: "Quote and contract",
    title: "An official quote {and contract for every project.}",
    lead: "Working with me is clear and safe from the first quote to delivery, and you can verify every document yourself.",
    url: "hassandev.sa/doc",
    client: "[Client name]",
    side: ["Quote", "Contract", "Payments", "Freelance license", "Verify authentication"],
    sideLabel: "PACKAGE",
    h4: "Quote", h4s: "illustrative sample",
    tabs: ["All-inclusive"],
    kpis: [["Package", "All-inclusive", ""], ["Price", fmt(PKG_PRO.price), "SAR one-time"], ["Languages", "Arabic and English", ""], ["Initial delivery", "Within hours", ""]],
    itemsTitle: "Quote items", itemsNote: "approved from your phone",
    items: ["A professional design that reflects your identity", "Responsive on mobile, tablet and desktop", "WhatsApp button and contact form", "SEO setup"],
    th: ["Item", "Status", "Price"],
    rows: [["Free hosting", "Included", "—", false], ["Dashboard to manage the site", "Included", "—", false], ["WhatsApp order button", "Included", "—", false]],
    f1: ["Approved from your phone", "Locked with a digital fingerprint"],
    f2: ["Tied to the freelance license", FL_NO],
  },
  stats: {
    giant: "identity",
    items: [
      { n: PREVIOUS_WORK.length, p: "introductory websites live now" },
      { n: 1, p: "year of free hosting" },
      { t: "Hours", p: "to initial delivery after receiving the content" },
    ],
  },
  steps: { eyebrow: "How it works", title: "From idea to launch {in four steps.}", step: "Step" },
  pricing: {
    eyebrow: "Packages and prices",
    title: "One complete package, {fixed price.}",
        pkgName: "Company website", pkgBadge: "Recommended",
    descs: ["A complete all-inclusive introductory website in Arabic and English, with a dashboard, SEO setup, Includes hosting and domain for the first year and official email connection."],
    once: "SAR · one-time",
    order: "Order on WhatsApp",
    consult: "Book a consultation on WhatsApp",
    details: "Package details",
    leftName: "Email and local hosting", leftDesc: "Add-on services, separate from the package.", leftUnit: "SAR per service",
    rightName: "Dashboard and content", rightDesc: "Edit your site yourself.", rightUnit: "SAR · dashboard",
    partial: "Content and identity: partial only",
    ask: "Ask about it",
    note: REVISION_NOTE.en,
  },
  faq: {
    eyebrow: "Questions",
    title: "The things clients {ask first.}",
    lead: "Another question? Message us on WhatsApp.",
    items: [
      ["How much is an introductory website?", "The complete all-inclusive package is " + fmt(PKG.price) + " SAR. The price is fixed and paid once."],
      ["Is hosting included?", "Yes, the package includes hosting and domain for the first year, plus official email connection."],
      ["How many revisions do I get after delivery?", "Three revisions after delivery with the package. " + REVISION_NOTE.en],
      ["How long does delivery take?", "The delivery time is set in the quote, based on the size of your site."],
      ["Do you write the content and design the identity?", "We help with content and identity partially only."],
      ["Can I edit the site myself?", "Yes, the dashboard is included in the package and you edit your site's text and images yourself."],
      ["Is the deal official?", "Yes. Every project has an official quote and contract tied to freelance license " + FL_NO + ", the site is authenticated by the Saudi Business Center under number " + SBC_NO + ", and payment goes to a bank account in my name only."],
    ],
  },
  cta: { eyebrow: "Ready when you are", title: "A website that {truly reflects you.}", wa: "Request a quote on WhatsApp", packages: "See the packages", small: "Verified " + SBC_NO + " · Freelance license " + FL_NO },
  footer: { desc: "Introductory websites that reflect your business identity.", status: "Verified by the Saudi Business Center", site: "Site", packages: "Packages", contact: "Contact", trust: "Trust", wa: "WhatsApp", call: "Call", contactPage: "Contact page", verify: "Verify authentication", cert: "Certificate (PDF)", addons: "Add-on services", wordmark: "hassandev", rights: "All rights reserved" },
  page: { home: "Home", packages: "Packages", packagesH1: "Packages and prices", addonsTitle: "{Add-on} services.", addonsLead: "Services separate from the packages, added to your site when you need them.", specs: "Specifications", features: "Full specifications", included: "Included", notIncluded: "Not included", moved: "We now specialize in introductory websites only. This link now shows the package below:", contact: "Contact us", allPackages: "All packages" },
};

export const lumenCopy = (lang) => (lang === "en" ? EN : AR);
