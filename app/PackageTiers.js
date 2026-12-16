import { BUILD_CATEGORIES, CATEGORIES, SUPPORT_TERMS, priceUnit, packageFeatures, packageNewFeatures, packagePath, packagesIn, packageSpecs } from "@/lib/service-packages";
import { OfferPrice, StartsFromOffer, StoreDiscountStrip } from "./OfferPrice";
import PackageCompare from "./PackageCompare";
import AllPackagesButton from "./AllPackagesButton";
import { getContent } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { makeWaLink } from "./HomePage";

// بطاقة «المتكاملة حسب المتطلبات»: ليست باقة بسعر ثابت، فتفتح واتساب لطلب عرض سعر
async function CustomTierCard({ c, lang }) {
  const en = lang === "en";
  const wa = makeWaLink(localize(await getContent(), en ? "en" : "ar"));
  const fresh = c.features.filter((f) => f[0] === c.custom.level).map((f) => f[en ? 2 : 1]);
  return (
    <a className="tier tier-custom" href={wa(en ? `${c.en}: ${c.custom.en} package (quote)` : `${c.ar}: الباقة ${c.custom.ar} (عرض سعر)`)} target="_blank" rel="noopener">
      <h3>{en ? c.custom.en : c.custom.ar}</h3>
      <p className="tier-price">
        <strong>{en ? c.custom.priceEn : c.custom.priceAr}</strong>
      </p>
      <p className="tier-plus">{en ? "Everything in the previous package, plus:" : "كل ما في الباقة السابقة، وفوقها:"}</p>
      <ul>
        {fresh.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <span className="tier-more">{en ? "Request a quote on WhatsApp →" : "اطلب عرض سعر عبر واتساب ←"}</span>
    </a>
  );
}

// الباقات التفصيلية بمستوياتها: كل بطاقة تفتح صفحة الباقة بمواصفاتها الكاملة
export function TierCard({ p, lang }) {
  const en = lang === "en";
  const highlights = p.cardFeatures ? p.cardFeatures[en ? "en" : "ar"] : null;
  const prev = p.level > 0 && !highlights;
  const fresh = packageNewFeatures(p, lang);
  const base = prev ? fresh : packageFeatures(p, lang);
  // باقات الدعم: التعديلات الصغيرة الشهرية تظهر في البطاقة مع المزايا
  const shown = highlights || (p.edits ? [p.edits[en ? 1 : 0], ...base] : base);
  const delivery = packageSpecs(p, lang).find((r) => r[0] === (en ? "Delivery" : "مدة التسليم") || r[0] === (en ? "Response time" : "سرعة الرد"));
  const term = p.plan === "annual" ? packageSpecs(p, lang).find((r) => r[0] === (en ? "Term" : "مدة الباقة")) : null;
  return (
    <a className={"tier" + (p.featured ? " tier-featured" : "") + (p.premium ? " tier-premium" : "")} href={packagePath(p, lang)}>
      {p.featured && <span className="tier-badge">{p.cat === "support" ? (en ? "Recommended" : "الخيار المقترح") : en ? "Most requested" : "الأكثر طلباً"}</span>}
      {p.premium && <span className="tier-badge tier-badge-premium">{en ? "Annual" : "سنوية"}</span>}
      <h3>{p.title ? p.title[en ? 1 : 0] : en ? p.en : p.ar}</h3>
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
      {p.extraNote && <p className="tier-footnote">{p.extraNote[en ? "en" : "ar"]}</p>}
      {term && (
        <p className="tier-meta">
          {term[0]}: {term[1]}
        </p>
      )}
      {delivery && !term && (
        <p className="tier-meta">
          {delivery[0]}: {delivery[1]}
        </p>
      )}
      <span className="tier-more">{en ? "Full specifications →" : "المواصفات الكاملة ←"}</span>
    </a>
  );
}

export function TierGroup({ cat, lang, heading = "h2", strip = true, allLink = false }) {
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
      <div className={"tier-grid" + (packagesIn(cat).length >= 4 ? " tier-grid-4" : "")}>
        {packagesIn(cat).map((p) => (
          <TierCard key={p.slug} p={p} lang={lang} />
        ))}
        {c.custom && <CustomTierCard c={c} lang={lang} />}
      </div>
      {!c.yearly && <PackageCompare cat={cat} lang={lang} />}
      {allLink && <AllPackagesButton lang={lang} />}
    </section>
  );
}

export default function PackageTiers({ lang, only, title, lead, strip = true, allLink = false }) {
  const en = lang === "en";
  const cats = only ? CATEGORIES.filter((c) => only.includes(c.id)) : BUILD_CATEGORIES;
  return (
    <div className="tiers" id="tiers">
      <h2 className="sec-h3">{title || (en ? "Detailed packages" : "الباقات التفصيلية")}</h2>
      <p className="sub">
        {lead ||
          (en
            ? "Both packages include free global hosting, 3 revisions after delivery, SEO setup and continuous security updates. Open any package to see its full specifications."
            : "الباقتان تشملان استضافة عالمية مجانية، و3 تعديلات بعد التسليم، وضبط SEO، وتحديثات أمنية مستمرة. افتح أي باقة لترى مواصفاتها الكاملة.")}
      </p>
      {cats.map((c) => (
        <TierGroup key={c.id} cat={c.id} lang={lang} heading="h3" strip={strip} allLink={allLink} />
      ))}
    </div>
  );
}

// روابط باقات الموقع التعريفي والخدمات الإضافية من الصفحات الأخرى
export function StartsFromLinks({ lang, cats = ["intro"] }) {
  const en = lang === "en";
  const base = en ? "/en/packages" : "/packages";
  return (
    <ul className="tier-links">
      <li>
        <a href={base + "#tiers-intro"}>{en ? "Introductory website: Arabic only 16,900 SAR, Arabic and English 27,900 SAR" : "الموقع التعريفي: عربي فقط 16,900 ريال، وعربي وإنجليزي 27,900 ريال"}</a>
      </li>
      <li>
        <a href={base + "#addons"}>{en ? "Add-on services (separate from the packages)" : "الخدمات الإضافية (منفصلة عن الباقات)"}</a>
      </li>
    </ul>
  );
}

// باقات الدعم السنوية القديمة لم تعد تُعرض (التخصص الآن في المواقع التعريفية فقط)
export function SupportTiers() {
  return null;
}
