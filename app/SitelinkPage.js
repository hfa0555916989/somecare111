import { getContent } from "@/lib/content";
import { localize, prefix, ui } from "@/lib/i18n";
import { siteUrl } from "@/lib/defaults";
import { SEO_PAGES } from "@/lib/seo-pages";
import { breadcrumbJsonLd, navItem } from "@/lib/sitelinks";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { About, Contact, makeWaLink, WaIcon } from "./HomePage";
import PriceAddendum from "./PriceAddendum";
import PreviousWork from "./PreviousWork";
import IntroAddons from "./IntroAddons";
import { SEO_SHOWN } from "@/lib/seo-pages";
import PackageTiers, { StartsFromLinks } from "./PackageTiers";
import SbcCertificateBadge from "./SbcCertificateBadge";

const COPY = {
  ar: {
    servicesLead: "متخصصون في المواقع التعريفية — موقعك يعكس هويتك جيداً. نبني من الرياض مواقع تعريفية فقط، ونتقنها.",
    worksLead: "مواقع تعريفية حقيقية منشورة وتعمل الآن، افتحها وشاهد الشكل قبل أن تطلب.",
    packagesLead: "باقتان للموقع التعريفي تُدفعان مرة واحدة، والخدمات الإضافية منفصلة عنهما.",
    blogLead: "مقالات عن تصميم المواقع التعريفية وأسعارها. الموقع التعريفي العربي بـ 16,900 ريال، والعربي والإنجليزي بـ 27,900 ريال.",
    guides: "صفحات الشرح",
    posts: "المقالات",
    ask: "اطلب هذه الخدمة",
    services: [
      { href: "/packages/website-arabic", title: "موقع تعريفي عربي فقط", text: "موقع تعريفي احترافي باللغة العربية يعكس هوية نشاطك: 16,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم." },
      { href: "/packages/website-bilingual", title: "موقع تعريفي عربي وإنجليزي", text: "موقع تعريفي احترافي بالعربي والإنجليزي: 27,900 ريال، مع استضافة عالمية مجانية و3 تعديلات بعد التسليم." },
      { href: "/packages#addons", title: "خدمات إضافية", text: "بريد إلكتروني رسمي داخل لوحة التحكم 12,000 ريال، واستضافة محلية ودومين سعودي 12,000 ريال، ولوحة تحكم للموقع 14,000 ريال. المحتوى والهوية: جزئي فقط." },
    ],
  },
  en: {
    servicesLead: "Specialists in introductory websites — a website that truly reflects your identity. From Riyadh, we build introductory websites only, and we do them well.",
    worksLead: "Real introductory websites that are live now. Open them and see the look before you order.",
    packagesLead: "Two introductory website packages paid once, with add-on services kept separate.",
    blogLead: "The articles are written in Arabic. An Arabic introductory website is 16,900 SAR, and Arabic and English is 27,900 SAR.",
    guides: "Guides",
    posts: "Articles",
    ask: "Ask about this service",
    services: [
      { href: "/en/packages/website-arabic", title: "Arabic-only introductory website", text: "A professional Arabic introductory website that reflects your identity: 16,900 SAR, with free global hosting and 3 revisions after delivery." },
      { href: "/en/packages/website-bilingual", title: "Arabic + English introductory website", text: "A professional Arabic and English introductory website: 27,900 SAR, with free global hosting and 3 revisions after delivery." },
      { href: "/en/packages#addons", title: "Add-on services", text: "Official email inside the dashboard 12,000 SAR, local hosting and a Saudi domain 12,000 SAR, and a site dashboard 14,000 SAR. Content and identity: partial only." },
    ],
  },
};

function Crumbs({ lang, page }) {
  const en = lang === "en";
  const home = prefix(lang) || "/";
  return (
    <nav className="crumbs" aria-label={en ? "Breadcrumb" : "مسار التنقل"}>
      <a href={home}>{en ? "Home" : "الرئيسية"}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{en ? page.en : page.ar}</span>
    </nav>
  );
}

function BlogList({ lang }) {
  const t = COPY[lang] || COPY.ar;
  const posts = SEO_PAGES.filter((p) => p.kind === "post" && SEO_SHOWN.has(p.id));
  const guides = SEO_PAGES.filter((p) => p.kind === "landing" && SEO_SHOWN.has(p.id));
  return (
    <>
      <p className="sub">{t.blogLead}</p>
      <PriceAddendum lang={lang} />
      <h2 className="sec-h3">{t.posts}</h2>
      <ul className="link-list">
        {posts.map((p) => (
          <li key={p.id}>
            <a href={p.path}>{p.h1}</a>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
      <h2 className="sec-h3">{t.guides}</h2>
      <ul className="link-list">
        {guides.map((p) => (
          <li key={p.id}>
            <a href={p.path}>{p.h1}</a>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function SitelinkPage({ id, lang }) {
  const page = navItem(id);
  const c = localize(await getContent(), lang);
  const t = ui(c.lang);
  const copy = COPY[c.lang] || COPY.ar;
  const wa = makeWaLink(c);
  const home = prefix(c.lang);
  const ld = breadcrumbJsonLd(siteUrl(c), c.lang, page);
  const h1 = c.lang === "en" ? page.en : page.ar;
  const wide = id === "packages" || id === "works";

  return (
    <>
      <SiteHeader c={c} icon={<WaIcon size={18} />} altPath={page.path} />
      <main className="page-main">
        <div className="wrap narrow">
          <Crumbs lang={c.lang} page={page} />
        </div>
        {id === "about" && c.about?.show !== false && <About a={c.about} t={t} heading="h1" title={h1} />}
        {id === "contact" && <Contact c={c} t={t} waLink={wa} heading="h1" title={h1} />}
        {id !== "about" && id !== "contact" && (
          <div className={wide ? "wrap" : "wrap narrow"}>
            <h1>{id === "packages" && c.lang !== "en" ? "الباقات والأسعار" : h1}</h1>
            {id === "packages" && <p className="hero-specialty">{c.lang === "en" ? "Specialists in introductory websites — a website that truly reflects your identity" : "متخصصون في المواقع التعريفية — موقعك يعكس هويتك جيداً"}</p>}
            {id === "services" && (
              <>
                <p className="sub">{copy.servicesLead}</p>
                <div className="svc-list">
                  {copy.services.map((s) => (
                    <article key={s.href} className="svc-card">
                      <h2>{s.title}</h2>
                      <p>{s.text}</p>
                      <a className="more-link" href={s.href}>
                        {copy.ask}
                      </a>
                    </article>
                  ))}
                </div>
                <StartsFromLinks lang={c.lang} />
                <PriceAddendum lang={c.lang} />
                <p className="page-cta">
                  <a className="btn" href={`${home}/contact`}>
                    {c.lang === "en" ? "Contact" : "تواصل معنا"}
                  </a>
                </p>
              </>
            )}
            {id === "works" && (
              <>
                <p className="sub">{copy.worksLead}</p>
                <PreviousWork lang={c.lang} />
                {c.gallery?.length > 0 && (
                  <div className="gal">
                    {c.gallery.map((g, i) => (
                      <figure key={i}>
                        <a href={g.src} target="_blank" rel="noopener">
                          <img src={g.src} alt={g.caption || h1} loading="lazy" />
                        </a>
                        {g.caption && <figcaption>{g.caption}</figcaption>}
                      </figure>
                    ))}
                  </div>
                )}
              </>
            )}
            {id === "packages" && (
              <>
                <p className="sub">{copy.packagesLead}</p>
                <SbcCertificateBadge lang={c.lang} compact variant="page" />
                <PackageTiers lang={c.lang} />
                <IntroAddons lang={c.lang} />
              </>
            )}
            {id === "blog" && <BlogList lang={c.lang} />}
          </div>
        )}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <SiteFooter c={c} />
    </>
  );
}
