// صفحات القائمة الرئيسية. نصوص الروابط هي ما يظهر في الهيدر والفوتر، وعناوين الصفحات أوضح لمحركات البحث.
export const SITE_NAV = [
  {
    id: "app-store-development",
    path: "/app-store-development",
    ar: "المواقع التعريفية",
    en: "Introductory websites",
    // لم تعد في القائمة: التخصص الآن في المواقع التعريفية فقط، والرابط يبقى يعمل
    hidden: true,
    titleAr: "تصميم موقع شركات | المطور حسن",
    titleEn: "Company website design | Hassan Developer",
    descAr: "المطور حسن متخصص في المواقع التعريفية: مواقع رسمية للشركات. الاحترافية 4,800 ريال، والمميزة 7,300 ريال.",
    descEn: "Hassan Developer specializes in introductory websites: official company sites. Professional 4,800 SAR, Premium 7,300 SAR.",
  },
  {
    id: "about",
    path: "/about",
    ar: "من نحن",
    en: "About",
    titleAr: "من نحن | المطور حسن",
    titleEn: "About us | Developer Hassan",
    descAr: "من نحن: المطور حسن متخصص من الرياض في المواقع التعريفية التي تعكس هوية نشاطك، بتعامل مباشر وعرض سعر وعقد رسمي.",
    descEn: "About Developer Hassan in Riyadh: specialists in introductory websites that reflect your identity, with a direct quote and an official contract.",
  },
  {
    id: "services",
    path: "/services",
    ar: "خدماتنا",
    en: "Services",
    titleAr: "خدماتنا | تصميم المواقع التعريفية",
    titleEn: "Our services | Introductory website design",
    descAr: "خدمات المطور حسن: تصميم مواقع رسمية للشركات. الاحترافية 4,800 ريال، والمميزة 7,300 ريال.",
    descEn: "Developer Hassan services: official company websites. Professional 4,800 SAR, Premium 7,300 SAR.",
  },
  {
    id: "works",
    path: "/works",
    ar: "أعمالنا",
    en: "Our work",
    titleAr: "أعمالنا | نماذج المواقع التعريفية",
    titleEn: "Our work | Introductory website examples",
    descAr: "أعمالنا: مواقع تعريفية منشورة تعمل الآن من تنفيذ المطور حسن، لترى الشكل قبل أن تطلب.",
    descEn: "Our work: live introductory websites built by Developer Hassan, so you can see the look before you order.",
  },
  {
    id: "packages",
    path: "/packages",
    ar: "الباقات",
    en: "Packages",
    titleAr: "الأسعار | احترافية 4,800 ومميزة 7,300 ريال",
    titleEn: "Pricing | Professional 4,800 and Premium 7,300 SAR",
    descAr: "الباقة الاحترافية 4,800 ريال والباقة المميزة 7,300 ريال: موقع رسمي عربي وإنجليزي، لوحة تحكم، إيميل رسمي وSEO.",
    descEn: "Professional 4,800 SAR and Premium 7,300 SAR: official bilingual site, dashboard, official email and SEO.",
  },
  {
    id: "blog",
    path: "/blog",
    ar: "المدونة",
    en: "Blog",
    titleAr: "المدونة | تصميم المواقع التعريفية",
    titleEn: "Blog | Introductory website design",
    descAr: "مدونة المطور حسن عن تصميم المواقع الرسمية. الاحترافية 4,800 والمميزة 7,300 ريال.",
    descEn: "Articles by Developer Hassan on official website design. Professional 4,800 and Premium 7,300 SAR.",
  },
  {
    id: "contact",
    path: "/contact",
    ar: "تواصل معنا",
    en: "Contact",
    titleAr: "تواصل معنا | المطور حسن",
    titleEn: "Contact us | Developer Hassan",
    descAr: "تواصل مع المطور حسن عبر واتساب أو نموذج الموقع. نرد على مدار الساعة ونرسل عرض السعر الرسمي على جوالك.",
    descEn: "Contact Developer Hassan on WhatsApp or the site form. We reply around the clock and send an official quote to your phone.",
  },
];

// روابط القائمة والفوتر وخريطة الموقع (بدون الصفحات المخفية)
export const MENU_NAV = SITE_NAV.filter((item) => !item.hidden);

export const navItem = (id) => SITE_NAV.find((item) => item.id === id);

export function navHref(item, lang) {
  return `${lang === "en" ? "/en" : ""}${item.path}`;
}

export const RESERVED_SLUGS = new Set([
  ...SITE_NAV.map((item) => item.id),
  "packages",
  "services",
  "security",
  "blog",
  "app-store-development",
  "programming-company-saudi",
  "app-design-saudi",
  "create-online-store",
  "go",
  "offer",
]);

export function breadcrumbJsonLd(site, lang, page) {
  const en = lang === "en";
  const home = en ? `${site}/en` : `${site}/`;
  const url = `${site}${navHref(page, lang)}`;
  const title = en ? page.titleEn : page.titleAr;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: en ? "Home" : "الرئيسية", item: home },
          { "@type": "ListItem", position: 2, name: en ? page.en : page.ar, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": url,
        name: title,
        description: en ? page.descEn : page.descAr,
        url,
        inLanguage: en ? "en" : "ar",
        isPartOf: { "@id": `${site}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
    ],
  };
}

export function sitelinkMeta(id, lang) {
  const page = navItem(id);
  const en = lang === "en";
  const title = en ? page.titleEn : page.titleAr;
  const description = en ? page.descEn : page.descAr;
  const path = navHref(page, lang);
  const image = id === "works"
    ? "/images/brand-og.png"
    : "/images/demo/home-1200.webp";
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: { "ar-SA": page.path, en: `/en${page.path}`, "x-default": page.path },
    },
    robots: { index: true, follow: true },
    openGraph: { type: "website", locale: en ? "en_US" : "ar_SA", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
