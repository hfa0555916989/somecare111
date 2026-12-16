// صفحات القائمة الرئيسية. نصوص الروابط هي ما يظهر في الهيدر والفوتر، وعناوين الصفحات أوضح لمحركات البحث.
export const SITE_NAV = [
  {
    id: "app-store-development",
    path: "/app-store-development",
    ar: "المواقع التعريفية",
    en: "Introductory websites",
    // لم تعد في القائمة: التخصص الآن في المواقع التعريفية فقط، والرابط يبقى يعمل
    hidden: true,
    titleAr: "تصميم موقع تعريفي من 16,900 ريال | المطور حسن",
    titleEn: "Introductory website design from 16,900 SAR | Hassan Developer",
    descAr: "المطور حسن متخصص في المواقع التعريفية: موقع تعريفي عربي بـ 16,900 ريال، أو عربي وإنجليزي بـ 27,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم.",
    descEn: "Hassan Developer specializes in introductory websites: Arabic only for 16,900 SAR, or Arabic and English for 27,900 SAR, with free global hosting and 3 revisions after delivery.",
  },
  {
    id: "security",
    path: "/security",
    ar: "الأمن السيبراني",
    en: "Cybersecurity",
    // خارج القائمة وخريطة الموقع: التخصص الآن في المواقع التعريفية فقط، والصفحة تبقى على رابطها
    hidden: true,
    titleAr: "أمن سيبراني للشركات: اختبار اختراق وامتثال NCA وساما",
    titleEn: "Cybersecurity for Enterprises: Penetration Testing & NCA Compliance",
    descAr: "خدمات الأمن السيبراني للشركات في السعودية مع الشريك الرسمي لـ Security Professionals Group: اختبار الاختراق، الحوكمة والامتثال، أمن OT.",
    descEn: "Cybersecurity for organizations in Saudi Arabia with the official SPG partner: penetration testing, governance and compliance, OT security.",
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
    descAr: "خدمات المطور حسن: تصميم مواقع تعريفية فقط. موقع تعريفي عربي بـ 16,900 ريال، أو عربي وإنجليزي بـ 27,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم، وخدمات إضافية منفصلة.",
    descEn: "Developer Hassan services: introductory websites only. Arabic only for 16,900 SAR, or Arabic and English for 27,900 SAR, with free global hosting and 3 revisions after delivery, plus separate add-ons.",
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
    titleAr: "الأسعار | موقع تعريفي عربي 16,900 ريال وعربي وإنجليزي 27,900 ريال",
    titleEn: "Pricing | Arabic website 16,900 SAR, Arabic and English 27,900 SAR",
    descAr: "باقات المواقع التعريفية: موقع تعريفي عربي فقط بـ 16,900 ريال، وموقع تعريفي عربي وإنجليزي بـ 27,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم. والخدمات الإضافية منفصلة: البريد الرسمي، والاستضافة المحلية والدومين السعودي، ولوحة التحكم.",
    descEn: "Introductory website packages: Arabic only for 16,900 SAR and Arabic and English for 27,900 SAR, with free global hosting and 3 revisions after delivery. Add-ons are separate: official email, local hosting with a Saudi domain, and a site dashboard.",
  },
  {
    id: "blog",
    path: "/blog",
    ar: "المدونة",
    en: "Blog",
    titleAr: "المدونة | تصميم المواقع التعريفية",
    titleEn: "Blog | Introductory website design",
    descAr: "مدونة المطور حسن عن تصميم المواقع التعريفية. موقع تعريفي عربي بـ 16,900 ريال، أو عربي وإنجليزي بـ 27,900 ريال.",
    descEn: "Articles by Developer Hassan on introductory website design. Arabic only for 16,900 SAR, or Arabic and English for 27,900 SAR.",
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
