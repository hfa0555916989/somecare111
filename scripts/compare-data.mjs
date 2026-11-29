// بيانات صور مقارنة الباقات (JSON) من المصدر الوحيد lib/service-packages.js
import * as P from "../lib/service-packages.js";
const L = (lang) => (lang === "ar" ? 0 : 1);
const out = [];
for (const cat of P.BUILD_CATEGORIES) {
  const tiers = P.packagesIn(cat.id);
  for (const lang of ["ar", "en"]) {
    const i = L(lang);
    const rows = [];
    const spec = (key, label) => {
      if (tiers.some((t) => t[key])) rows.push({ label, cells: tiers.map((t) => (t[key] ? (key === "revisions" ? t[key][i].replace(/\s*(بعد التسليم|after delivery)/, "") : t[key][i]) : "—")), spec: true });
    };
    spec("pages", lang === "ar" ? "عدد الصفحات" : "Pages");
    spec("languages", lang === "ar" ? "اللغات" : "Languages");
    spec("revisions", lang === "ar" ? "التعديلات بعد التسليم" : "Revisions after delivery");
    spec("delivery", lang === "ar" ? "مدة التسليم" : "Delivery");
    let feats = cat.features;
    if (cat.id === "store") {
      feats = feats.filter((f) => f[0] > 0);
      rows.push({ label: lang === "ar" ? "أساسيات المتجر: لوحة تحكم، دفع، شحن، تتبع الطلبات، استيراد المنتجات، كوبونات وتقييمات" : "Store essentials: dashboard, payments, shipping, order tracking, product import, coupons and reviews", cells: tiers.map(() => true) });
    }
    for (const f of feats) rows.push({ label: f[1 + i], cells: tiers.map((t) => t.level >= f[0]) });
    rows.push({ label: lang === "ar" ? "دومين واستضافة ودعم فني مجاناً لمدة سنة" : "Free domain, hosting and technical support for one year", cells: tiers.map(() => true) });
    out.push({
      cat: cat.id, lang, title: cat[lang],
      from: P.formatPrice(P.startsFrom(cat.id)),
      tiers: tiers.map((t) => ({ slug: t.slug, name: t[lang], price: P.formatPrice(t.price), featured: !!t.featured, basic: t.level === 0 })),
      rows,
    });
  }
}
console.log(JSON.stringify(out));
