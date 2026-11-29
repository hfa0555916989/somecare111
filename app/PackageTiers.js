import { BUILD_CATEGORIES, CATEGORIES, SUPPORT_TERMS, formatPrice, priceUnit, packageFeatures, packageNewFeatures, packagePath, packagesIn, packageSpecs, startsFrom } from "@/lib/service-packages";
import SIZES from "@/lib/compare-images.json";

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
        <strong>{formatPrice(p.price)}</strong> <span>{priceUnit(p, lang)}</span>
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
          {en ? `starts from ${formatPrice(startsFrom(cat))} SAR${c.yearly ? " a year" : ""}` : `تبدأ من ${formatPrice(startsFrom(cat))} ريال${c.yearly ? " سنوياً" : ""}`}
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
  const cats = only ? CATEGORIES.filter((c) => only.includes(c.id)) : BUILD_CATEGORIES;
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

// صور مقارنة الباقات الأساسية بالباقات الأعلى (تُولَّد بـ scripts/render_compare_images.py)
export function ComparisonImages({ lang, cats = ["intro", "store", "service"], title, compact = false }) {
  const en = lang === "en";
  const l = en ? "en" : "ar";
  const base = en ? "/en/packages" : "/packages";
  const names = { intro: en ? "Business website" : "الموقع التعريفي", store: en ? "Online stores" : "المتاجر الإلكترونية", service: en ? "Service websites with apps" : "المواقع الخدمية مع التطبيقات" };
  return (
    <div className={"cmp" + (compact ? " cmp-compact" : "")} id={compact ? undefined : "compare"}>
      {!compact && <h2 className="sec-h3">{title || (en ? "Compare the basic package with the higher ones" : "قارن الباقة الأساسية بالباقات الأعلى")}</h2>}
      {!compact && (
        <p className="sub">
          {en
            ? "Each image shows what the basic package includes and what every higher package adds, with the prices. Tap an image to open it at full size."
            : "كل صورة توضح ما تشمله الباقة الأساسية وما تضيفه كل باقة أعلى، مع الأسعار. اضغط على الصورة لفتحها بالحجم الكامل."}
        </p>
      )}
      {compact && <p className="cmp-title">{en ? "See the comparison between the basic and higher packages" : "شاهد المقارنة بين الباقات الأساسية والأعلى"}</p>}
      <div className="cmp-grid">
        {cats.map((c) => {
          const name = `compare-${c}-${l}`;
          const href = compact ? `${base}#compare` : `/images/packages/${name}.png`;
          return (
            <figure key={c} className="cmp-item">
              <a href={href} {...(compact ? {} : { target: "_blank", rel: "noopener" })}>
                <picture>
                  <source srcSet={`/images/packages/${name}.webp`} type="image/webp" />
                  <img src={`/images/packages/${name}.png`} width={1080} height={SIZES[name] || 1400} loading="lazy" decoding="async"
                    alt={en ? `${names[c]} package comparison with prices` : `مقارنة باقات ${names[c]} مع الأسعار`} />
                </picture>
              </a>
              <figcaption>
                {names[c]} · {en ? `from ${formatPrice(startsFrom(c))} SAR` : `تبدأ من ${formatPrice(startsFrom(c))} ريال`}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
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
