// يطبع بيانات الباقات (للصور) بصيغة JSON من المصدر الوحيد lib/service-packages.js
import * as P from "../lib/service-packages.js";
const out = P.SERVICE_PACKAGES.map((p) => ({
  slug: p.slug,
  price: P.formatPrice(p.price),
  cat: P.categoryOf(p).ar,
  name: P.packageTitle(p, "ar").replace(/^[^:]*: /, ""),
  yearly: P.isYearly(p),
  featured: !!p.featured,
  specs: P.packageSpecs(p, "ar").filter(([k]) => ["الصفحات", "اللغات", "الاستضافة", "التعديلات"].includes(k)),
  features: p.cardFeatures ? p.cardFeatures.ar : P.packageFeatures(p, "ar"),
  fresh: p.cardFeatures ? [] : P.packageNewFeatures(p, "ar"),
  level: p.cardFeatures ? 0 : p.level,
  annualPlan: p.plan === "annual",
  included: P.packageIncluded(p, "ar"),
  custom_included: !!p.included,
}));
console.log(JSON.stringify(out));
