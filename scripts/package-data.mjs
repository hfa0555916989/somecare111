// يطبع بيانات الباقات (للصور) بصيغة JSON من المصدر الوحيد lib/service-packages.js
import * as P from "../lib/service-packages.js";
const out = P.SERVICE_PACKAGES.map((p) => ({
  slug: p.slug,
  price: P.formatPrice(p.price),
  cat: P.categoryOf(p).ar,
  name: /^(المتجر|الدعم)/.test(p.ar) ? p.ar : `الباقة ${p.ar}`,
  yearly: P.isYearly(p),
  level: p.level,
  featured: !!p.featured,
  specs: P.packageSpecs(p, "ar"),
  features: P.packageFeatures(p, "ar"),
  fresh: P.packageNewFeatures(p, "ar"),
  included: P.packageIncluded(p, "ar"),
}));
console.log(JSON.stringify(out));
