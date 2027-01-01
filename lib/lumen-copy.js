// نصوص التصميم الجديد (مستوحى من قالب Lumen، رخصة MIT) للصفحة الرئيسية وصفحات الباقات.
// كل رقم أو اسم هنا حقيقي من الموقع. لا تُضاف خانات فارغة أو نصوص مؤقتة.
import { INTRO_ADDONS, CATEGORIES, REVISION_NOTE } from "./service-packages.js";
import { PREVIOUS_WORK } from "./previous-work.js";
import { OFFER_FEATURES, OFFER_NAME, OFFER_PRICE } from "./offer-landing.js";
import { PUBLIC_FEATURES_EN } from "./public-packages.js";

export const SBC_NO = "0000341941";
export const FL_NO = "FL-273857775";
export const fmt = (n) => Number(n).toLocaleString("en-US");
export const PKG_PRO = { price: OFFER_PRICE, title: [OFFER_NAME, "Launch package"], subtitle: ["موقع بتصميم جذاب بالعربي والإنجليزي حتى 3 صفحات", "An attractive website in Arabic and English, up to 3 pages"] };
export const PKG_PREMIUM = PKG_PRO;
export const PKG_COMPANY = PKG_PRO;
export const PKG = PKG_PRO;
export const PKG_CP = PKG_PRO;
export const addon = (id) => INTRO_ADDONS.find((a) => a.id === id);
export const INTRO_FEATURES = CATEGORIES.find((c) => c.id === "intro")?.features || [];

const AR = {
  dir: "rtl",
  specialty: "موقع لنشاطك بتصميم جذاب، عربي وإنجليزي.",
  scroll: "مرّر",
  nav: { cta: "اطلب عرض سعر", lang: "English", menu: "القائمة", close: "إغلاق" },
  hero: {
    status: "تواصل معنا 24 ساعة",
    statusAria: "تواصل معنا 24 ساعة عبر واتساب",
    offer: "باقة الانطلاقة: 320 ريال",
    pill: "موثّق",
    pillText: "المركز السعودي للأعمال · " + SBC_NO,
    ctaPackages: "شاهد الباقات",
    proofStrong: "وثيقة عمل حر " + FL_NO,
    proofText: "ممارس عمل حر مسجّل لدى وزارة الموارد البشرية",
    telemetry: [
      { label: "مواقع منشورة تعمل الآن", value: String(PREVIOUS_WORK.length), live: true },
      { label: "باقة الانطلاقة", value: fmt(OFFER_PRICE), unit: "ريال مرة واحدة" },
      { label: "استضافة ودومين", value: "سنة كاملة" },
    ],
  },
  logos: "مواقع أطلقناها وتعمل الآن",
  statement: {
    eyebrow: "لماذا موقع واضح لنشاطك",
    text: "موقعك أول ما يراه عميلك قبل أن يكلّمك. لذلك نصممه حتى {يعكس موقعك هويتك جيداً.}",
    name: "المطور حسن",
    role: "ممارس عمل حر مرخّص · الرياض",
  },
  stages: [
    { num: "01 / الكود", title: "كود نظيف، {سطراً بسطر.}", text: "نبني موقعك بالكود ونتابعه بأنفسنا من الفكرة حتى الإطلاق، بتعامل مباشر بدون وسطاء.", chips: ["تصميم متجاوب", "تهيئة SEO", "عربي RTL", "English"] },
    { num: "02 / الهوية", title: "موقعك {يعكس هويتك.}", text: "ألوان نشاطك وشعاره وخطوطه في كل صفحة، يعرّف بك كما تحب أن يراك عملاؤك.", stat: ["320", "باقة الانطلاقة<br>ريال مرة واحدة"] },
    { num: "03 / الإطلاق", title: "إطلاق {واستضافة ودومين.}", text: "ننشر الموقع مع الاستضافة والدومين لأول سنة.", stat: ["1", "سنة استضافة ودومين<br>مع الباقة"] },
  ],
  hud: [
    [0, "index.html", "يُكتب الآن", "left:-4%;top:8%", true], [0, "dir", '="rtl"', "right:-2%;bottom:10%"],
    [1, "--brand", "#d4a84b", "left:2%;top:20%", true], [1, "font", "IBM Plex Sans Arabic", "right:0;top:42%"], [1, "logo.svg", "✓", "left:10%;bottom:14%"],
    [2, "deploy", "✓ نطاقك", "left:2%;top:14%", true], [2, "https", "مفعّل", "right:0;bottom:18%"],
  ],
  bento: {
    title: "كل ما يحتاجه {موقعك.}",
    lead: "تصميم يعكس هويتك، ومتجاوب مع كل الأجهزة، ومهيّأ لمحركات البحث، مع الاستضافة والدومين لأول سنة.",
    identity: { kicker: "هوية نشاطك", h: "يعكس هويتك", p: "تصميم احترافي بألوان نشاطك وشعاره، يعرّف بك كما تحب أن يراك عملاؤك.", pages: ["الرئيسية", "من نحن", "الخدمات", "تواصل معنا"], pagesLabel: "صفحات تعرّف بنشاطك" },
    ring: { v: "1", s: "باقة الانطلاقة", h: "تعديلات واضحة", p: "جولة تعديل واحدة بعد التسليم." },
    devices: { hub: "موقعك", nodes: ["جوال", "تابلت", "كمبيوتر"], h: "متجاوب لكل الأجهزة", p: "يظهر بشكل مرتب على الجوال والتابلت والكمبيوتر." },
    code: { h: "كود سريع ونظيف", p: "صفحات تفتح بسرعة وتحافظ على زوّارك." },
    seo: { h: "تهيئة SEO", p: "تهيئة لمحركات البحث، مع زر واتساب ونموذج تواصل وخرائط قوقل.", meta: ["أساسات SEO", "title · meta · schema"] },
    toggles: { h: "استضافة ودومين", p: "الاستضافة والدومين لأول سنة، مع زر واتساب ولوحة تحكم وإيميل رسمي.", items: [["استضافة ودومين", true], ["زر واتساب", true], ["لوحة تحكم", true], ["إيميل رسمي", true]] },
    price: { h: "سعر ثابت يُدفع مرة واحدة", p: "باقة الانطلاقة 320 ريال. بدون اشتراك شهري.", of: "ريال · مرة واحدة", rows: [["باقة الانطلاقة", "320"], ["الدفع", "مرة واحدة"]] },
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
    tabs: ["الانطلاقة", "المحتوى"],
    kpis: [["الباقة", "الانطلاقة", ""], ["السعر", fmt(OFFER_PRICE), "ريال مرة واحدة"], ["اللغات", "عربي + إنجليزي", ""], ["التسليم", "5 أيام", ""]],
    itemsTitle: "بنود العرض", itemsNote: "توافق عليها من جوالك",
    items: OFFER_FEATURES.slice(0, 4),
    th: ["البند", "الحالة", "السعر"],
    rows: [["الاستضافة والدومين لأول سنة", "مشمول", "—", false], ["لوحة تحكم وإيميل رسمي", "مشمول", "—", false], ["زر واتساب ونموذج تواصل وخرائط قوقل", "مشمول", "—", false]],
    f1: ["تمت الموافقة من الجوال", "ببصمة رقمية لا يتغيّر بعدها سعر ولا بند"],
    f2: ["مرتبط بوثيقة العمل الحر", FL_NO],
  },
  stats: {
    giant: "هويتك",
    items: [
      { n: PREVIOUS_WORK.length, p: "مواقع منشورة وتعمل الآن" },
      { n: 1, p: "سنة استضافة ودومين" },
      { t: "ساعات", p: "تسليم أولي بعد استلام المحتوى" },
    ],
  },
  steps: { eyebrow: "طريقة العمل", title: "من الفكرة إلى الإطلاق {في أربع خطوات.}", step: "الخطوة" },
  pricing: {
    eyebrow: "الباقات والأسعار",
    title: "باقة واحدة، {بسعر ثابت.}",
    pkgName: "موقع رسمي", pkgBadge: "باقة الانطلاقة",
    descs: [PKG_PRO.subtitle[0]],
    once: "ريال · مرة واحدة",
    order: "اطلب الباقة عبر واتساب",
    consult: "اطلب استشارة عبر واتساب",
    details: "تفاصيل الباقة",
    leftName: "البريد والاستضافة المحلية", leftDesc: "خدمات إضافية منفصلة عن الباقة.", leftUnit: "ريال لكل خدمة",
    rightName: "لوحة التحكم والمحتوى", rightDesc: "تعدّل موقعك بنفسك.", rightUnit: "ريال · لوحة تحكم",
    partial: "المحتوى والهوية: جزئي فقط",
    ask: "اسأل عن الخدمة",
    note: "التعديل يعني تغيير محتوى موجود، ولا يشمل إضافة ميزات جديدة.",
  },
  faq: {
    eyebrow: "أسئلة شائعة",
    title: "أسئلة {تُسأل أولاً.}",
    lead: "عندك سؤال ثاني؟ راسلنا على واتساب ونرد عليك.",
    items: [
      ["كم سعر باقة الانطلاقة؟", "باقة الانطلاقة " + fmt(OFFER_PRICE) + " ريال. السعر ثابت ويُدفع مرة واحدة."],
      ["هل الاستضافة والدومين مشمولان؟", "نعم. الباقة تشمل الاستضافة والدومين لأول سنة."],
      ["ماذا تشمل الباقة؟", OFFER_FEATURES.join("، ") + "."],
      ["كم تعديل أحصل عليه بعد التسليم؟", "جولة تعديل واحدة بعد التسليم."],
      ["كم مدة التسليم؟", "التسليم خلال 5 أيام بعد استلام المحتوى."],
      ["هل أقدر أعدّل الموقع بنفسي؟", "نعم. لوحة تحكم تعدّل منها محتواك."],
      ["هل التعامل رسمي؟", "نعم. لكل مشروع عرض سعر وعقد رسمي، مرتبط بوثيقة العمل الحر " + FL_NO + "، والموقع موثّق من المركز السعودي للأعمال برقم " + SBC_NO + "، والتحويل على حساب بنكي باسمي فقط."],
    ],
  },
  cta: { eyebrow: "جاهز نبدأ؟", title: "موقعك يعكس {هويتك جيداً.}", wa: "اطلب عرض سعر عبر واتساب", packages: "شاهد الباقات", small: "موثّق " + SBC_NO + " · وثيقة عمل حر " + FL_NO },
  footer: { desc: "مواقع تعكس هوية نشاطك.", status: "موثّق من المركز السعودي للأعمال", site: "الموقع", packages: "الباقات", contact: "تواصل", trust: "التوثيق", wa: "واتساب", call: "اتصال", contactPage: "صفحة التواصل", verify: "تحقق من التوثيق", cert: "شهادة التوثيق (PDF)", addons: "الخدمات الإضافية", wordmark: "hassandev", rights: "جميع الحقوق محفوظة" },
  page: { home: "الرئيسية", packages: "الباقات", packagesH1: "الباقات والأسعار", addonsTitle: "خدمات {إضافية.}", addonsLead: "خدمات منفصلة عن الباقات، تضيفها لموقعك عند الحاجة.", specs: "المواصفات", features: "المواصفات الكاملة", included: "مشمول", notIncluded: "غير مشمول", moved: "هذا الرابط يعرض الباقة التالية:", contact: "تواصل معنا", allPackages: "كل الباقات" },
};

const EN = {
  dir: "ltr",
  specialty: "A website for your business, in Arabic and English.",
  scroll: "Scroll",
  nav: { cta: "Get a quote", lang: "العربية", menu: "Menu", close: "Close" },
  hero: {
    status: "Contact Us 24/7",
    statusAria: "Contact Us 24/7 on WhatsApp",
    offer: "Launch package: 320 SAR",
    pill: "Verified",
    pillText: "Saudi Business Center · " + SBC_NO,
    ctaPackages: "See the packages",
    proofStrong: "Freelance license " + FL_NO,
    proofText: "Registered freelancer with the Ministry of Human Resources",
    telemetry: [
      { label: "Live websites running now", value: String(PREVIOUS_WORK.length), live: true },
      { label: "Launch package", value: fmt(OFFER_PRICE), unit: "SAR one-time" },
      { label: "Hosting and domain", value: "A full year" },
    ],
  },
  logos: "Websites we launched, live now",
  statement: {
    eyebrow: "Why a clear website for your business",
    text: "Your website is the first thing a client sees before they call you. So we design it so that {your website truly reflects your identity.}",
    name: "Developer Hassan",
    role: "Licensed freelancer · Riyadh",
  },
  stages: [
    { num: "01 / Code", title: "Clean code, {line by line.}", text: "We build your website in code and follow it ourselves from idea to launch, working with you directly with no middlemen.", chips: ["Responsive design", "SEO setup", "Arabic RTL", "English"] },
    { num: "02 / Identity", title: "A site that {reflects you.}", text: "Your colors, logo and fonts on every page, presenting you the way you want your clients to see you.", stat: ["320", "Launch package<br>SAR one-time"] },
    { num: "03 / Launch", title: "Launch with {hosting and a domain.}", text: "We publish the site with hosting and a domain for the first year.", stat: ["1", "year of hosting and domain<br>with the package"] },
  ],
  hud: [
    [0, "index.html", "writing now", "left:-4%;top:8%", true], [0, "dir", '="ltr"', "right:-2%;bottom:10%"],
    [1, "--brand", "#d4a84b", "left:2%;top:20%", true], [1, "font", "Geist", "right:0;top:42%"], [1, "logo.svg", "✓", "left:10%;bottom:14%"],
    [2, "deploy", "✓ your domain", "left:2%;top:14%", true], [2, "https", "on", "right:0;bottom:18%"],
  ],
  bento: {
    title: "Everything your {website needs.}",
    lead: "A design that reflects your identity, responsive on every device, SEO-ready, with hosting and a domain for the first year.",
    identity: { kicker: "Your identity", h: "Reflects your identity", p: "A professional design in your colors and logo, presenting you the way you want clients to see you.", pages: ["Home", "About", "Services", "Contact"], pagesLabel: "Pages that present your business" },
    ring: { v: "1", s: "Launch package", h: "Clear revisions", p: "One revision round after delivery." },
    devices: { hub: "Your site", nodes: ["Mobile", "Tablet", "Desktop"], h: "Responsive on every device", p: "Looks right on mobile, tablet and desktop." },
    code: { h: "Fast, clean code", p: "Pages that load fast and keep your visitors." },
    seo: { h: "SEO setup", p: "Search engine setup, with a WhatsApp button, contact form, and Google Maps.", meta: ["SEO foundations", "title · meta · schema"] },
    toggles: { h: "Hosting and domain", p: "Hosting and a domain for the first year, with WhatsApp, a dashboard, and an official email.", items: [["Hosting and domain", true], ["WhatsApp button", true], ["Admin dashboard", true], ["Official email", true]] },
    price: { h: "A fixed price, paid once", p: "Launch package 320 SAR. No monthly fee.", of: "SAR · one-time", rows: [["Launch package", "320"], ["Payment", "Once"]] },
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
    tabs: ["Launch", "Content"],
    kpis: [["Package", "Launch", ""], ["Price", fmt(OFFER_PRICE), "SAR one-time"], ["Languages", "Arabic + English", ""], ["Delivery", "5 days", ""]],
    itemsTitle: "Quote items", itemsNote: "approved from your phone",
    items: PUBLIC_FEATURES_EN.slice(0, 4),
    th: ["Item", "Status", "Price"],
    rows: [["Hosting and domain for the first year", "Included", "—", false], ["Dashboard and official email", "Included", "—", false], ["WhatsApp, contact form, and Google Maps", "Included", "—", false]],
    f1: ["Approved from your phone", "Locked with a digital fingerprint"],
    f2: ["Tied to the freelance license", FL_NO],
  },
  stats: {
    giant: "identity",
    items: [
      { n: PREVIOUS_WORK.length, p: "websites live now" },
      { n: 1, p: "year of hosting and domain" },
      { t: "Hours", p: "to initial delivery after receiving the content" },
    ],
  },
  steps: { eyebrow: "How it works", title: "From idea to launch {in four steps.}", step: "Step" },
  pricing: {
    eyebrow: "Packages and prices",
    title: "One package, {a fixed price.}",
    pkgName: "Official website", pkgBadge: "Most chosen by companies",
    descs: [PKG_PRO.subtitle[1]],
    once: "SAR · one-time",
    order: "Order on WhatsApp",
    consult: "Book a consultation on WhatsApp",
    details: "Package details",
    leftName: "Email and local hosting", leftDesc: "Add-on services, separate from the package.", leftUnit: "SAR per service",
    rightName: "Dashboard and content", rightDesc: "Edit your site yourself.", rightUnit: "SAR · dashboard",
    partial: "Content and identity: partial only",
    ask: "Ask about it",
    note: "A revision changes existing content and does not add new features.",
  },
  faq: {
    eyebrow: "Questions",
    title: "The things clients {ask first.}",
    lead: "Another question? Message us on WhatsApp.",
    items: [
      ["How much is the Launch package?", "The Launch package is " + fmt(OFFER_PRICE) + " SAR. The price is fixed and paid once."],
      ["Are hosting and the domain included?", "Yes. The package includes hosting and a domain for the first year."],
      ["What does the package include?", PUBLIC_FEATURES_EN.join(", ") + "."],
      ["How many revisions do I get after delivery?", "One revision round after delivery."],
      ["How long does delivery take?", "Delivery is within 5 days after we receive the content."],
      ["Can I edit the site myself?", "Yes. A dashboard lets you edit your content."],
      ["Is the deal official?", "Yes. Every project has an official quote and contract tied to freelance license " + FL_NO + ", the site is authenticated by the Saudi Business Center under number " + SBC_NO + ", and payment goes to a bank account in my name only."],
    ],
  },
  cta: { eyebrow: "Ready when you are", title: "A website that {truly reflects you.}", wa: "Request a quote on WhatsApp", packages: "See the packages", small: "Verified " + SBC_NO + " · Freelance license " + FL_NO },
  footer: { desc: "Websites that reflect your business identity.", status: "Verified by the Saudi Business Center", site: "Site", packages: "Packages", contact: "Contact", trust: "Trust", wa: "WhatsApp", call: "Call", contactPage: "Contact page", verify: "Verify authentication", cert: "Certificate (PDF)", addons: "Add-on services", wordmark: "hassandev", rights: "All rights reserved" },
  page: { home: "Home", packages: "Packages", packagesH1: "Packages and prices", addonsTitle: "{Add-on} services.", addonsLead: "Services separate from the packages, added to your site when you need them.", specs: "Specifications", features: "Full specifications", included: "Included", notIncluded: "Not included", moved: "This link now shows the package below:", contact: "Contact us", allPackages: "All packages" },
};

export const lumenCopy = (lang) => (lang === "en" ? EN : AR);
