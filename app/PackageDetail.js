import { getContent } from "@/lib/content";
import { localize, prefix } from "@/lib/i18n";
import { siteUrl } from "@/lib/defaults";
import {
  APP_REVIEW_NOTE, REVISION_NOTE, SUPPORT_TERMS, categoryOf, isAnnualPlan, isYearly, packageIncluded, packageNotIncluded, priceUnit, formatPrice, packageBySlug, packageFeatures, packageImage,
  packagePath, packageSpecs, packageTitle, packagesIn, resolvePackageRoute,
} from "@/lib/service-packages";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { makeWaLink, WaIcon } from "./HomePage";
import SbcCertificateBadge from "./SbcCertificateBadge";
import PackageCompare from "./PackageCompare";
import AllPackagesButton from "./AllPackagesButton";
import { OfferPrice, StoreDiscountStrip } from "./OfferPrice";
import { getDiscounts } from "@/lib/discounts-store";
import { packageSellPrice } from "@/lib/package-offers";

export function packageMeta(slug, lang) {
  const p = resolvePackageRoute(slug)?.pkg;
  if (!p) return {};
  const en = lang === "en";
  const title = `${packageTitle(p, lang)} ${en ? `for ${formatPrice(p.price)} SAR` : `بـ ${formatPrice(p.price)} ريال`} | ${en ? "Developer Hassan" : "المطور حسن"}`;
  const features = p.cardFeatures ? p.cardFeatures[en ? "en" : "ar"] : packageFeatures(p, lang);
  const description = isAnnualPlan(p)
    ? en
      ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR a year, paid upfront, with no monthly option. ${features.join(", ")}.`
      : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال سنوياً تُدفع مقدّماً، بلا خيار شهري: ${features.join("، ")}.`
    : isYearly(p)
    ? en
      ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR a year, from the second year (the first year of support is free with every store). ${features.join(", ")}. ${p.response[1]}.`
      : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال سنوياً من السنة الثانية (السنة الأولى من الدعم مجانية مع كل متجر): ${features.join("، ")}. ${p.response[0]}.`
    : p.included
    ? en
      ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR one-time, with free global hosting and 3 revisions after delivery. ${features.slice(0, 4).join(", ")}.`
      : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال مرة واحدة، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم: ${features.slice(0, 4).join("، ")}.`
    : en
    ? `${packageTitle(p, "en")}: ${formatPrice(p.price)} SAR one-time. ${features.slice(0, 4).join(", ")}. Domain, hosting and one year of support included. Delivery: ${p.delivery[1]}.`
    : `${packageTitle(p, "ar")} بـ ${formatPrice(p.price)} ريال مرة واحدة: ${features.slice(0, 4).join("، ")}. يشمل الدومين والاستضافة والدعم الفني لسنة. مدة التسليم: ${p.delivery[0]}.`;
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
  const wa = makeWaLink(c);
  const home = prefix(c.lang) || "/";
  const title = packageTitle(p, L);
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
        description: features.join(en ? ", " : "، "),
        brand: { "@type": "Brand", name: en ? "Developer Hassan" : "المطور حسن" },
        offers: { "@type": "Offer", price: String(packageSellPrice(p, Date.now(), discounts)), priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
      },
    ],
  };
  const sell = packageSellPrice(p, Date.now(), discounts);
  const waText = en ? `${title} (${formatPrice(sell)} SAR)` : `${title} (${formatPrice(sell)} ريال)`;

  return (
    <>
      <SiteHeader c={c} icon={<WaIcon size={18} />} altPath={`/packages/${from || p.slug}`} />
      <main className="page-main">
        <div className="wrap">
          {p.cat === "store" && <StoreDiscountStrip lang={L} />}
          {from && (
            <p className="pkd-note pkd-moved" role="note">
              {en ? "We now specialize in introductory websites only. This link now shows the package below:" : "نتخصص الآن في المواقع التعريفية فقط، وهذا الرابط يعرض الباقة التالية:"}{" "}
              <a href={packagePath(p, L)}>{title}</a>
            </p>
          )}
          <nav className="crumbs" aria-label={en ? "Breadcrumb" : "مسار التنقل"}>
            <a href={home}>{en ? "Home" : "الرئيسية"}</a>
            <span aria-hidden="true">/</span>
            <a href={`${prefix(c.lang)}/packages`}>{en ? "Packages" : "الباقات"}</a>
            <span aria-hidden="true">/</span>
            <a href={`${prefix(c.lang)}/packages#tiers-${p.cat}`}>{en ? cat.en : cat.ar}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{en ? p.en : p.ar}</span>
          </nav>
          <div className="pkd">
            <div className="pkd-main">
              <p className="pk-label">{en ? cat.en : cat.ar}</p>
              <h1>{title}</h1>
              <p className="pkd-price">
                <OfferPrice slug={p.slug} regular={p.price} unit={isAnnualPlan(p) ? (en ? "SAR a year, paid upfront, no monthly option" : "ريال سنوياً، تُدفع مقدّماً، بلا خيار شهري") : isYearly(p) ? (en ? "SAR a year, paid upfront" : "ريال سنوياً، تُدفع مقدّماً") : en ? "SAR, one-time payment" : "ريال، تُدفع مرة واحدة"} lang={L} />
              </p>
              <p className="sub">{en ? cat.leadEn : cat.leadAr}</p>
              <dl className="pkd-specs">
                {specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {(p.revisions || p.edits) && <p className="pkd-note pkd-rev">{REVISION_NOTE[L]}</p>}
              {isYearly(p) && !isAnnualPlan(p) && <p className="pkd-note">{SUPPORT_TERMS[L]}</p>}
              {p.extraNote && <p className="pkd-note">{p.extraNote[L]}</p>}
              <div className="pkd-cta">
                <a className="btn" href={wa(waText)} target="_blank" rel="noopener">
                  <WaIcon size={18} /> {en ? "Order this package on WhatsApp" : "اطلب هذه الباقة عبر واتساب"}
                </a>
                <a className="btn btn-ghost" href={`${prefix(c.lang)}/contact`}>
                  {en ? "Contact us" : "تواصل معنا"}
                </a>
              </div>
              <AllPackagesButton lang={L} />
              <SbcCertificateBadge lang={c.lang} compact variant="page" />
            </div>
            <figure className="pkd-img">
              <a href={packageImage(p)} target="_blank" rel="noopener">
                <img src={packageImage(p, "webp")} width="1080" height="1350" alt={title} />
              </a>
            </figure>
          </div>

          <h2 className="sec-h3">{en ? "Full specifications" : "المواصفات الكاملة"}</h2>
          <ul className="pkd-list">
            {(highlights || features).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {inherited.length > 0 && (
            <>
              <h2 className="sec-h3">{en ? "Advanced package features included" : "مميزات الباقة المتقدمة المشمولة"}</h2>
              <ul className="pkd-list">
                {inherited.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}

          <div className="pkd-cols">
            <section>
              <h2 className="sec-h3">{en ? "Included" : "مشمول في الباقة"}</h2>
              <ul className="pkd-list">
                {packageIncluded(p, L).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="sec-h3">{en ? "Not included" : "غير مشمول"}</h2>
              <ul className="pkd-list pkd-no">
                {packageNotIncluded(p, L).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {p.apps && <p className="pkd-note">{APP_REVIEW_NOTE[L]}</p>}
              {p.customFeatures && (
                <p className="pkd-note">
                  {en
                    ? `The ${p.customFeatures} custom features are named in the contract before work starts. Any other feature is quoted separately.`
                    : `الميزات الخاصة (حتى ${p.customFeatures}) تُكتب بالاسم في العقد قبل بدء العمل، وأي ميزة غيرها تتسعّر بشكل منفصل.`}
                </p>
              )}
            </section>
          </div>

          <p className="pkd-note">
            {en
              ? isYearly(p) ? "The quote and the contract for this package list these same specifications, the term and the payment terms." : "The quote and the contract for this package list these same specifications, the delivery time and the support."
              : isYearly(p) ? "عرض السعر والعقد لهذه الباقة يُكتب فيهما نفس هذه المواصفات ومدة الباقة وشروط الدفع." : "عرض السعر والعقد لهذه الباقة يُكتب فيهما نفس هذه المواصفات ومدة التسليم والدعم."}
          </p>

          {siblings.length > 1 && <PackageCompare cat={p.cat} lang={L} current={p.slug} />}
          <AllPackagesButton lang={L} />
          <div className="pkd-sticky">
            <p>
              <small>{en ? p.en : p.ar}</small>
              <OfferPrice slug={p.slug} regular={p.price} unit={isYearly(p) ? priceUnit(p, L) : en ? "SAR" : "ريال"} lang={L} note={false} />
            </p>
            <a className="btn" href={wa(waText)} target="_blank" rel="noopener">
              <WaIcon size={18} /> {en ? "Order now" : "اطلب الباقة"}
            </a>
          </div>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <SiteFooter c={c} />
    </>
  );
}
