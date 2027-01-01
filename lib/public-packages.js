// الباقة الظاهرة للزائر: باقة الانطلاقة فقط. باقات 4,800 و7,300 تبقى لوثائق الإدارة فقط.
import { OFFER_FEATURES, OFFER_NAME, OFFER_PRICE, OFFER_WA_TEXT } from "./offer-landing.js";

export const PUBLIC_FEATURES_EN = [
  "Attractive website in Arabic and English (up to 3 pages)",
  "Dashboard to edit your content",
  "Search engine optimization (SEO)",
  "Official email linked to your business name",
  "WhatsApp button, contact form, and Google Maps",
  "Hosting and domain for the first year",
  "One revision round",
  "Delivery within 5 days",
];

export const PUBLIC_PACKAGES = [
  {
    slug: "launch",
    cat: "intro",
    level: 0,
    price: OFFER_PRICE,
    featured: false,
    title: [OFFER_NAME, "Launch package"],
    subtitle: [
      "موقع بتصميم جذاب بالعربي والإنجليزي حتى 3 صفحات",
      "An attractive website in Arabic and English, up to 3 pages",
    ],
    waText: {
      ar: OFFER_WA_TEXT,
      en: "Hello, I would like the Launch package",
    },
    cardFeatures: { ar: OFFER_FEATURES, en: PUBLIC_FEATURES_EN },
  },
];

export const publicPackagePath = (lang) => (lang === "en" ? "/en/packages" : "/packages");
