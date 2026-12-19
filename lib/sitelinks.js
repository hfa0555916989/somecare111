// صفحات القائمة الرئيسية. نصوص الروابط هي ما يظهر في الهيدر والفوتر، وعناوين الصفحات أوضح لمحركات البحث.
export const SITE_NAV = [
  {
    id: "app-store-development",
    path: "/app-store-development",
    ar: "المواقع التعريفية",
    en: "Introductory websites",
    // لم تعد في القائمة: التخصص الآن في المواقع التعريفية فقط، والرابط يبقى يعمل
    hidden: true,
    titleAr: "تصميم موقع شركات من 2,300 ريال | المطور حسن",
    titleEn: "Company website design from 2,300 SAR | Hassan Developer",
    descAr: "المطور حسن متخصص في المواقع التعريفية: موقع رسمي للشركات (عربي + إنجليزي) في خمس باقات: الأساسية بـ 2,300 ريال، والأعمال بـ 3,900 ريال، والاحترافية بـ 4,800 ريال، والمتكاملة بـ 6,500 ريال، والشركات الكبيرة بـ 65,900 ريال.",
    descEn: "Hassan Developer specializes in introductory websites: an official company website (Arabic + English) in five packages: Basic for 2,300 SAR, Business for 3,900 SAR, Professional for 4,800 SAR, Complete for 6,500 SAR and Large Companies for 65,900 SAR.",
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
    descAr: "خدمات المطور حسن: تصميم مواقع تعريفية فقط. موقع رسمي للشركات (عربي + إنجليزي) في خمس باقات: الأساسية بـ 2,300 ريال، والأعمال بـ 3,900 ريال، والاحترافية بـ 4,800 ريال، والمتكاملة بـ 6,500 ريال، والشركات الكبيرة بـ 65,900 ريال، وخدمات إضافية منفصلة.",
    descEn: "Developer Hassan services: introductory websites only. an official company website (Arabic + English) in five packages: Basic for 2,300 SAR, Business for 3,900 SAR, Professional for 4,800 SAR, Complete for 6,500 SAR and Large Companies for 65,900 SAR, plus separate add-ons.",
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
    titleAr: "الأسعار | خمس باقات من 2,300 إلى 65,900 ريال",
    titleEn: "Pricing | Five packages from 2,300 to 65,900 SAR",
    descAr: "باقة الموقع التعريفي: موقع رسمي للشركات (عربي + إنجليزي) في خمس باقات: الأساسية بـ 2,300 ريال، والأعمال بـ 3,900 ريال، والاحترافية بـ 4,800 ريال، والمتكاملة بـ 6,500 ريال، والشركات الكبيرة بـ 65,900 ريال. البريد الرسمي والاستضافة المحلية والدومين غير مشمولة.",
    descEn: "Introductory website package: an official company website (Arabic + English) in five packages: Basic for 2,300 SAR, Business for 3,900 SAR, Professional for 4,800 SAR, Complete for 6,500 SAR and Large Companies for 65,900 SAR. Official email, local hosting and a domain are not included.",
  },
  {
    id: "blog",
    path: "/blog",
    ar: "المدونة",
    en: "Blog",
    titleAr: "المدونة | تصميم المواقع التعريفية",
    titleEn: "Blog | Introductory website design",
    descAr: "مدونة المطور حسن عن تصميم المواقع التعريفية. خمس باقات من 2,300 إلى 65,900 ريال.",
    descEn: "Articles by Developer Hassan on introductory website design. five packages from 2,300 to 65,900 SAR.",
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
  const image = "/images/demo/home-1200.webp";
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
