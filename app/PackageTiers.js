import { BUILD_CATEGORIES, CATEGORIES, SUPPORT_TERMS, priceUnit, packageFeatures, packageNewFeatures, packagePath, packagesIn, packageSpecs } from "@/lib/service-packages";
import { OfferPrice, StartsFromOffer, StoreDiscountStrip } from "./OfferPrice";

// الباقات التفصيلية بمستوياتها: كل بطاقة تفتح صفحة الباقة بمواصفاتها الكاملة
export function TierCard({ p, lang }) {
  const en = lang === "en";
  const prev = p.level > 0;
  const fresh = packageNewFeatures(p, lang);
  const base = prev ? fresh : packageFeatures(p, lang);
  // باقات الدعم: التعديلات الصغيرة الشهرية تظهر في البطاقة مع المزايا
  const shown = p.edits ? [p.edits[en ? 1 : 0], ...base] : base;
  const delivery = packageSpecs(p, lang).find((r) => r[0] === (en ? "Delivery" : "مدة التسليم") || r[0] === (en ? "Response time" : "سرعة الرد"));
  return (
    <a className={"tier" + (p.featured ? " tier-featured" : "")} href={packagePath(p, lang)}>
      {p.featured && <span className="tier-badge">{en ? "Recommended" : "الخيار المقترح"}</span>}
      <h3>{en ? p.en : p.ar}</h3>
      <p className="tier-price">
        <OfferPrice slug={p.slug} regular={p.price} unit={priceUnit(p, lang)} lang={lang} />
      </p>
      {prev && <p className="tier-plus">{en ? "Everything in the previous package, plus:" : "كل ما في الباقة السابقة، وفوقها:"}</p>}
      <ul>
        {shown.slice(0, 6).map((f) => (
          <li key={f}>{f}</li>
        ))}
        {shown.length > 6 && <li>{en ? `and ${shown.length - 6} more` : shown.length - 6 === 1 ? "وميزة أخرى" : shown.length - 6 === 2 ? "وميزتان أخريان" : `و${shown.length - 6} مزايا أخرى`}</li>}
      </ul>
      {delivery && (
        <p className="tier-meta">
          {delivery[0]}: {delivery[1]}
        </p>
      )}
      <span className="tier-more">{en ? "Full specifications →" : "المواصفات الكاملة ←"}</span>
    </a>
  );
}

export function TierGroup({ cat, lang, heading = "h2", strip = true }) {
  const c = CATEGORIES.find((x) => x.id === cat);
  const en = lang === "en";
  const H = heading;
  return (
    <section className="tier-group" id={`tiers-${cat}`}>
      {cat === "store" && strip && <StoreDiscountStrip lang={lang} />}
      <H className="sec-h3">
        {en ? c.en : c.ar}{" "}
        <small className="tier-from">
          <StartsFromOffer lang={lang} cat={cat} yearly={c.yearly} />
        </small>
      </H>
      {c.yearly && <p className="sub">{en ? c.leadEn : c.leadAr}</p>}
      <div className="tier-grid">
        {packagesIn(cat).map((p) => (
          <TierCard key={p.slug} p={p} lang={lang} />
        ))}
      </div>
    </section>
  );
}

export default function PackageTiers({ lang, only, title, lead, strip = true }) {
  const en = lang === "en";
  const cats = only ? CATEGORIES.filter((c) => only.includes(c.id)) : BUILD_CATEGORIES;
  return (
    <div className="tiers" id="tiers">
      <h2 className="sec-h3">{title || (en ? "Detailed packages" : "الباقات التفصيلية")}</h2>
      <p className="sub">
        {lead ||
          (en
            ? "Every package includes a domain, hosting and one year of support, SEO setup and continuous security updates. Open any package to see its full specifications."
            : "كل الباقات تشمل الدومين والاستضافة والدعم الفني لسنة، وضبط SEO، وتحديثات أمنية مستمرة. افتح أي باقة لترى مواصفاتها الكاملة.")}
      </p>
      {cats.map((c) => (
        <TierGroup key={c.id} cat={c.id} lang={lang} heading="h3" strip={strip} />
      ))}
    </div>
  );
}

// روابط الباقات الثلاث الحالية (والأملاك) من الصفحات الأخرى
export function StartsFromLinks({ lang, cats = ["intro", "store", "service", "property"] }) {
  const en = lang === "en";
  const base = en ? "/en/packages" : "/packages";
  const label = {
    intro: en ? "Business website: 150 SAR" : "الموقع التعريفي: 150 ريال",
    store: en ? "Online store, one package: 850 SAR" : "المتجر الإلكتروني، باقة واحدة: 850 ريال",
    service: en ? "iOS and Android apps for a store or services: 1,700 SAR" : "تطبيقات iOS وAndroid لمتجر أو لخدمات: 1,700 ريال",
    property: en ? "Property management system: 1,700 SAR" : "نظام إدارة الأملاك: 1,700 ريال",
  };
  return (
    <ul className="tier-links">
      {cats.map((c) => (
        <li key={c}>
          <a href={`${base}#tiers-${c}`}>{label[c]}</a>
        </li>
      ))}
    </ul>
  );
}

// باقات الدعم الفني السنوية للمتجر (من السنة الثانية)
export function SupportTiers({ lang }) {
  const en = lang === "en";
  return (
    <div className="tiers support-tiers" id="support">
      <TierGroup cat="support" lang={lang} heading="h2" />
      <p className="pkd-note">{en ? SUPPORT_TERMS.en : SUPPORT_TERMS.ar}</p>
    </div>
  );
}
