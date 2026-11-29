import { CATEGORIES, formatPrice, packageFeatures, packageNewFeatures, packagePath, packagesIn, packageSpecs, startsFrom } from "@/lib/service-packages";

// الباقات التفصيلية بمستوياتها: كل بطاقة تفتح صفحة الباقة بمواصفاتها الكاملة
export function TierCard({ p, lang }) {
  const en = lang === "en";
  const prev = p.level > 0;
  const fresh = packageNewFeatures(p, lang);
  const shown = prev ? fresh : packageFeatures(p, lang);
  const delivery = packageSpecs(p, lang).find((r) => r[0] === (en ? "Delivery" : "مدة التسليم"));
  return (
    <a className={"tier" + (p.featured ? " tier-featured" : "")} href={packagePath(p, lang)}>
      {p.featured && <span className="tier-badge">{en ? "Recommended" : "الخيار المقترح"}</span>}
      <h3>{en ? p.en : p.ar}</h3>
      <p className="tier-price">
        <strong>{formatPrice(p.price)}</strong> <span>{en ? "SAR one-time" : "ريال مرة واحدة"}</span>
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

export function TierGroup({ cat, lang, heading = "h2" }) {
  const c = CATEGORIES.find((x) => x.id === cat);
  const en = lang === "en";
  const H = heading;
  return (
    <section className="tier-group" id={`tiers-${cat}`}>
      <H className="sec-h3">
        {en ? c.en : c.ar}{" "}
        <small className="tier-from">
          {en ? `starts from ${formatPrice(startsFrom(cat))} SAR` : `تبدأ من ${formatPrice(startsFrom(cat))} ريال`}
        </small>
      </H>
      <p className="sub">{en ? c.leadEn : c.leadAr}</p>
      <div className="tier-grid">
        {packagesIn(cat).map((p) => (
          <TierCard key={p.slug} p={p} lang={lang} />
        ))}
      </div>
    </section>
  );
}

export default function PackageTiers({ lang, only, title, lead }) {
  const en = lang === "en";
  const cats = only ? CATEGORIES.filter((c) => only.includes(c.id)) : CATEGORIES;
  return (
    <div className="tiers" id="tiers">
      <h2 className="sec-h3">{title || (en ? "Detailed packages" : "الباقات التفصيلية")}</h2>
      <p className="sub">
        {lead ||
          (en
            ? "Business websites start from 2,300 SAR, online stores from 8,500 SAR (with two apps from 12,500 SAR), and service websites with apps from 11,300 SAR. Every package includes a domain, hosting and one year of support, SEO setup and continuous security updates. Open any package to see its full specifications."
            : "الموقع التعريفي يبدأ من 2,300 ريال، والمتجر الإلكتروني يبدأ من 8,500 ريال (ومع تطبيقين يبدأ من 12,500 ريال)، والموقع الخدمي مع التطبيقات يبدأ من 11,300 ريال. كل الباقات تشمل الدومين والاستضافة والدعم الفني لسنة، وضبط SEO، وتحديثات أمنية مستمرة. افتح أي باقة لترى مواصفاتها الكاملة.")}
      </p>
      {cats.map((c) => (
        <TierGroup key={c.id} cat={c.id} lang={lang} heading="h3" />
      ))}
    </div>
  );
}

// سطر «يبدأ من» صغير يربط بالباقات التفصيلية من الصفحات الأخرى
export function StartsFromLinks({ lang, cats = ["intro", "store", "service"] }) {
  const en = lang === "en";
  const base = en ? "/en/packages" : "/packages";
  const label = {
    intro: en ? "Business website starts from 2,300 SAR" : "الموقع التعريفي يبدأ من 2,300 ريال",
    store: en ? "Online store starts from 8,500 SAR, with two apps from 12,500 SAR" : "المتجر الإلكتروني يبدأ من 8,500 ريال، ومع تطبيقين يبدأ من 12,500 ريال",
    service: en ? "Service website with apps starts from 11,300 SAR" : "الموقع الخدمي مع التطبيقات يبدأ من 11,300 ريال",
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
