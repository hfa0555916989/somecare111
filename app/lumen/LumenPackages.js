/*
 * /packages and /en/packages in the Lumen design (adapted from Lumen, MIT, app/lumen/vendor/LICENSE).
 * Same URL and SEO metadata as before; the two packages and the add-ons in Lumen's pricing section.
 */
import { getContent } from "@/lib/content";
import { localize, prefix } from "@/lib/i18n";
import { siteUrl } from "@/lib/defaults";
import { breadcrumbJsonLd, navItem } from "@/lib/sitelinks";
import { INTRO_ADDONS, addonPriceLabel } from "@/lib/service-packages";
import { lumenCopy } from "@/lib/lumen-copy";
import SbcCertificateBadge from "../SbcCertificateBadge";
import { LumenShell, LumenPricing, LumenFaq, LumenCta, Em, faqJsonLd, waLinkOf } from "./LumenParts";

const ICONS = {
  bell: <path d="M8 2.5a3.5 3.5 0 00-3.5 3.5v2.4L3 11h10l-1.5-2.6V6A3.5 3.5 0 008 2.5zM6.5 13a1.5 1.5 0 003 0" />,
  shield: <path d="M8 2l5 2v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V4l5-2z" />,
  chart: <path d="M3 13V3m0 10h10M6 10V7m3 3V5m3 5V8" />,
  award: <path d="M8 2.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM6 9l-1 4.5 3-1.5 3 1.5L10 9" />,
};

export default async function LumenPackages({ lang }) {
  const c = localize(await getContent(), lang);
  const en = c.lang === "en";
  const L = lumenCopy(c.lang);
  const page = navItem("packages");
  const ld = breadcrumbJsonLd(siteUrl(c), c.lang, page);
  const wa = waLinkOf(c);
  return (
    <LumenShell c={c} altPath={page.path} page="packages">
      <section className="lm-page-hero" data-gl>
        <div className="lm-wrap">
          <div className="lm-hero-copy">
            <nav className="lm-crumbs" aria-label={en ? "Breadcrumb" : "مسار التنقل"}>
              <a href={prefix(c.lang) || "/"}>{L.page.home}</a><span aria-hidden="true">/</span><span aria-current="page">{en ? page.en : page.ar}</span>
            </nav>
            <h1 className="lm-display">{en ? page.en : L.page.packagesH1}</h1>
            <p className="lm-specialty">{L.specialty}</p>
            <p className="lm-lead">{c.titles?.packagesSub}</p>
            <div className="lm-hero-ctas" style={{ marginTop: 30 }}>
              <a href={wa()} target="_blank" rel="noopener" className="lm-btn lm-btn-primary lm-btn-lg lm-magnetic">{L.cta.wa}</a>
              <a href="#pricing" className="lm-btn lm-btn-ghost lm-btn-lg">{L.hero.ctaPackages}</a>
            </div>
            <div className="lm-sbc">
              <SbcCertificateBadge lang={c.lang} compact variant="page" />
            </div>
          </div>
        </div>
      </section>
      <LumenPricing c={c} />
      <section className="lm-features lm-solid lm-alt" id="addons-list">
        <div className="lm-wrap">
          <div className="lm-sec-head lm-split">
            <h2 className="lm-h2" data-split><Em text={L.page.addonsTitle} /></h2>
            <p className="lm-lead" data-reveal-one>{L.page.addonsLead}</p>
          </div>
          <div className="lm-bento lm-addon-grid" data-reveal>
            {INTRO_ADDONS.map((a) => (
              <article key={a.id} className="lm-cell lm-spot lm-s3">
                <span className="lm-addon-ic"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[a.icon]}</svg></span>
                <div className="lm-addon-price">{addonPriceLabel(a, c.lang)}</div>
                <div className="lm-txt"><h3>{en ? a.en : a.ar}</h3><p>{en ? a.descEn : a.descAr}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <LumenFaq c={c} />
      <LumenCta c={c} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, faqJsonLd(c)]).replace(/</g, "\\u003c") }} />
    </LumenShell>
  );
}
