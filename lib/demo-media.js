// صور المتجر التجريبي ولوحة التحكم بعد قص شريط المتصفح، بنسخ WebP متجاوبة.
const widths = [480, 800, 1200];

function shot(stem, alt, altEn, caption, captionEn) {
  return {
    src: `/images/demo/${stem}-800.webp`,
    srcSet: widths.map((w) => `/images/demo/${stem}-${w}.webp ${w}w`).join(", "),
    alt,
    altEn,
    caption,
    captionEn,
    width: 1200,
    height: 702,
  };
}

// شريط إطار المتصفح في قسم التجربة: اسم وصفي، بلا رابط لموقع متوقف.
export const DEMO_FRAME_LABEL = "demo";

// روابط المتجر التجريبي القديم وبرنامج المحاسب المحترف وحراجنا لم تعد تُعرض.
const DEAD_URL = /https?:\/\/(?:www\.)?(?:somecare\.shop|hrajna\.com|almohasebpro\.com)(?:\/[^\s"'<>]*)?/gi;
const OLD_DEMO_HOST = /https?:\/\/retail-store-template-production-fllgug\.laravel\.cloud(?:\/[^\s"'<>]*)?/gi;
const RETIRED_LINE = /^[^\n]*(?:المحاسب المحترف|Professional Accountant|Almohaseb Pro|almohasebpro|hrajna\.com|حراجنا)[^\n]*$/gim;

export function replaceDemoUrls(value) {
  if (typeof value === "string") {
    const next = value.replace(DEAD_URL, "").replace(OLD_DEMO_HOST, "").replace(RETIRED_LINE, "");
    if (next === value) return value;
    return next.replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").replace(/^\n+|\n+$/g, "");
  }
  if (Array.isArray(value)) return value.map(replaceDemoUrls).filter((item) => item !== "");
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = replaceDemoUrls(v);
    return out;
  }
  return value;
}

export const DEMO_SHOTS = [
  shot("home", "واجهة متجر إلكتروني تجريبي مع سلة ومنتجات", "Demo store home", "واجهة المتجر", "Store home"),
  shot("home-sections", "أقسام المتجر التجريبي بعد التمرير", "Store sections", "أقسام المتجر", "Store sections"),
  shot("products", "صفحة منتجات المتجر التجريبي", "Product listing", "قائمة المنتجات", "Products"),
  shot("product", "صفحة منتج في المتجر التجريبي", "Product page", "صفحة المنتج", "Product page"),
  shot("cart", "سلة الشراء في المتجر التجريبي", "Shopping cart", "سلة الشراء", "Cart"),
  shot("admin", "لوحة تحكم المتجر: الطلبات والمبيعات", "Admin dashboard", "لوحة التحكم", "Dashboard"),
  shot("admin-products", "إدارة المنتجات في لوحة التحكم", "Admin products", "إدارة المنتجات", "Manage products"),
  shot("admin-orders", "إدارة الطلبات في لوحة التحكم", "Admin orders", "إدارة الطلبات", "Orders"),
  shot("admin-analytics", "تقارير المبيعات في لوحة التحكم", "Admin analytics", "التقارير", "Analytics"),
  shot("admin-settings", "إعدادات المتجر في لوحة التحكم", "Admin settings", "الإعدادات", "Settings"),
];

export const DEMO_VIDEO = {
  mp4: "/video/store-demo.mp4",
  webm: "/video/store-demo.webm",
  poster: "/images/demo/home-800.webp",
  width: 960,
  height: 560,
};
