import { getContent } from "@/lib/content";
import { localize, prefix } from "@/lib/i18n";
import { siteUrl } from "@/lib/defaults";
import {
  APP_REVIEW_NOTE, REVISION_NOTE, SUPPORT_TERMS, categoryOf, isAnnualPlan, isYearly, packageIncluded, packageNotIncluded, priceUnit, formatPrice, packageBySlug, packageFeatures, packageImage,
  packagePath, packageSpecs, packageTitle, packagesIn, packageWaHref, resolvePackageRoute,
} from "@/lib/service-packages";
import { LumenShell, LumenPricing, LumenFaq, LumenCta, Check } from "./lumen/LumenParts";
import { lumenCopy } from "@/lib/lumen-copy";
import { makeWaLink, WaIcon } from "./HomePage";
import SbcCertificateBadge from "./SbcCertificateBadge";
import AllPackagesButton from "./AllPackagesButton";
import { OfferPrice, StoreDiscountStrip } from "./OfferPrice";
import { getDiscounts } from "@/lib/discounts-store";
import { packageSellPrice } from "@/lib/package-offers";
import { premiumLanding } from "@/lib/premium-landing";

export function packageMeta(slug, lang) {
  const p = resolvePackageRoute(slug)?.pkg;
  if (!p) return {};
  const en = lang === "en";
  const landing = p.slug === "website-premium" ? premiumLanding(lang) : null;
  const title = landing?.title || `${packageTitle(p, lang)} ${en ? `for ${formatPrice(p.price)} SAR` : `بـ ${formatPrice(p.price)} ريال`} | ${en ? "Developer Hassan" : "المطور حسن"}`;
  const features = p.cardFeatures ? p.cardFeatures[en ? "en" : "ar"] : packageFeatures(p, lang);
  const description = landing?.description || (isAnnualPlan(p)
    ? en
      ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR a year, paid upfront, with no monthly option. ${features.join(", ")}.`
      : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال سنوياً تُدفع مقدّماً، بلا خيار شهري: ${features.join("، ")}.`
    : isYearly(p)
    ? en
      ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR a year, from the second year (the first year of support is free with every store). ${features.join(", ")}. ${p.response[1]}.`
      : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال سنوياً من السنة الثانية (السنة الأولى من الدعم مجانية مع كل متجر): ${features.join("، ")}. ${p.response[0]}.`
    : p.included
    ? en
      ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR one-time. ${features.slice(0, 4).join(", ")}.`
      : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال مرة واحدة: ${features.slice(0, 4).join("، ")}.`
    : en
    ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR one-time. ${features.slice(0, 4).join(", ")}. Domain, hosting and one year of support included. Delivery: ${p.delivery[1]}.`
    : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال مرة واحدة: ${features.slice(0, 4).join("، ")}. يشمل الدومين والاستضافة والدعم الفني لسنة. مدة التسليم: ${p.delivery[0]}.`);
  const path = packagePath(p, lang);
  const image = { url: packageImage(p), width: 1080, height: 1350, alt: packageTitle(p, lang) };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: { "ar-SA": packagePath(p, "ar"), en: packagePath(p, "en"), "x-default": packagePath(p, "ar") } },
    robots: { index: true, follow: true },
    openGraph: { type: "website", locale: en ? "en_US" : "ar_SA", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [packageImage(p)] },
  };
}

export default async function PackageDetail({ slug, lang }) {
  // الرابط القديم لباقة متعددة المستويات يعرض الباقة الجديدة المطابقة له بنفس الرابط
  const { pkg: p, from } = resolvePackageRoute(slug);
  const c = localize(await getContent(), lang);
  const en = c.lang === "en";
  const L = en ? "en" : "ar";
  const cat = categoryOf(p);
  const home = prefix(c.lang) || "/";
  const title = packageTitle(p, L);
  const landing = p.slug === "website-premium" ? premiumLanding(L) : null;
  const features = packageFeatures(p, L);
  const highlights = p.cardFeatures ? p.cardFeatures[L] : null;
  const inherited = highlights ? features.filter((f) => !highlights.includes(f)) : [];
  const specs = packageSpecs(p, L);
  const siblings = packagesIn(p.cat);
  const discounts = await getDiscounts();
  const site = siteUrl(c);
  const url = `${site}${packagePath(p, L)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: en ? "Home" : "الرئيسية", item: en ? `${site}/en` : `${site}/` },
          { "@type": "ListItem", position: 2, name: en ? "Packages" : "الباقات", item: `${site}${en ? "/en" : ""}/packages` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
      {
        "@type": "Product",
        name: title,
        image: `${site}${packageImage(p)}`,
        description: landing?.description || features.join(en ? ", " : "، "),
        brand: { "@type": "Brand", name: en ? "Developer Hassan" : "المطور حسن" },
        offers: { "@type": "Offer", price: String(packageSellPrice(p, Date.now(), discounts)), priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      },
    ],
  };
  const sell = packageSellPrice(p, Date.now(), discounts);

  // تصميم Lumen (رخصة MIT، انظر app/lumen/vendor/LICENSE)
  const LC = lumenCopy(c.lang).page;
  const level = 0;
  return (
    <LumenShell c={c} altPath={"/packages/" + (from || p.slug)} page="package">
      <section className="lm-page-hero" data-gl>
        <div className="lm-wrap">
          <div className="lm-hero-copy">
            <nav className="lm-crumbs" aria-label={en ? "Breadcrumb" : "مسار التنقل"}>
              <a href={home}>{LC.home}</a><span aria-hidden="true">/</span>
              <a href={prefix(c.lang) + "/packages"}>{LC.packages}</a><span aria-hidden="true">/</span>
              <span aria-current="page">{en ? p.en : p.ar}</span>
            </nav>
            {from && <p className="lm-moved" role="note">{LC.moved} <a href={packagePath(p, L)}>{title}</a></p>}
            <span className="lm-eyebrow" style={{ marginTop: 22 }}>{landing ? landing.eyebrow : en ? cat.en : cat.ar}</span>
            <h1 className="lm-display">{landing ? landing.h1 : title}</h1>
            <div className="lm-pkd-price"><b>{formatPrice(sell)}</b><small>{en ? "SAR, one-time payment" : "ريال، تُدفع مرة واحدة"}</small></div>
            <p className="lm-lead">{p.subtitle ? p.subtitle[en ? 1 : 0] : en ? cat.leadEn : cat.leadAr}</p>
            <div className="lm-hero-ctas" style={{ marginTop: 30 }}>
              <a className="lm-btn lm-btn-primary lm-btn-lg lm-magnetic" href={packageWaHref(p, L)} target="_blank" rel="noopener">{en ? "Order this package on WhatsApp" : "اطلب هذه الباقة عبر واتساب"}</a>
              <a className="lm-btn lm-btn-ghost lm-btn-lg" href={prefix(c.lang) + "/packages"}>{LC.allPackages}</a>
            </div>
            <div className="lm-sbc">
              <SbcCertificateBadge lang={c.lang} compact variant="page" />
            </div>
          </div>
          <div className="lm-telemetry">
            {specs.slice(0, 4).map(([k, v]) => (
              <div key={k}><span>{k}</span><b style={{ fontSize: 18 }}>{v}</b></div>
            ))}
          </div>
        </div>
      </section>
      {landing && (
        <section className="lm-pkd-about lm-solid lm-edge">
          <div className="lm-wrap">
            <div className="lm-sec-head">
              <span className="lm-eyebrow">{landing.sectionEyebrow}</span>
              {landing.blocks.map((block) => (
                <div key={block.h2} className="lm-pkd-about-block">
                  <h2 className="lm-h2">{block.h2}</h2>
                  <p className="lm-lead">{block.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="lm-pkd-cols lm-solid lm-edge">
        <div className="lm-wrap">
          <div className="lm-plans" data-reveal>
            <article className={"lm-plan" + (p.featured ? " lm-featured" : "")}>
              <h3>{LC.features}{p.badge && <span>{p.badge[en ? 1 : 0]}</span>}</h3>
              <ul>
                {(highlights || features).map((f) => <li key={f}><Check />{f}</li>)}
                {(p.cardExcluded?.[L] || []).map((f) => <li key={f} className="lm-plan-no"><span aria-hidden="true">✗</span>{f}</li>)}
              </ul>
              {(p.revisions || p.edits) && <p className="lm-desc" style={{ marginTop: 0 }}>{REVISION_NOTE[L]}</p>}
            </article>
            <article className="lm-plan">
              <h3>{LC.included}</h3>
              <ul>{packageIncluded(p, L).map((f) => <li key={f}><Check />{f}</li>)}</ul>
              <h3>{LC.notIncluded}</h3>
              <ul>{packageNotIncluded(p, L).map((f) => <li key={f}><span aria-hidden="true" style={{ width: 16, flex: "none", textAlign: "center", color: "var(--fg-50)" }}>—</span>{f}</li>)}</ul>
              <p className="lm-desc" style={{ marginTop: 0 }}>{en ? "The quote and the contract for this package list these same specifications, the delivery time and the support." : "عرض السعر والعقد لهذه الباقة يُكتب فيهما نفس هذه المواصفات ومدة التسليم والدعم."}</p>
            </article>
          </div>
        </div>
      </section>
      <LumenPricing c={c} active={level} />
      <LumenFaq c={c} />
      <LumenCta c={c} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </LumenShell>
  );
}
