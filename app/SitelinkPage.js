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
    packagesLead: "ثلاث باقات لموقع الشركات تُدفع مرة واحدة.",
    blogLead: "مقالات عن تصميم المواقع التعريفية وأسعارها. الباقة الأساسية 2,300 ريال والاحترافية 9,900 ريال والشاملة 65,900 ريال.",
    guides: "صفحات الشرح",
    posts: "المقالات",
    ask: "اطلب هذه الخدمة",
    services: [
      { href: "/packages/website-arabic", title: "الباقة الأساسية للشركات", text: "موقع رسمي للشركات (عربي + إنجليزي) شامل لوحة تحكم واستضافة مجانية: 2,300 ريال." },
      { href: "/packages/website-professional", title: "الباقة الاحترافية للشركات", text: "موقع رسمي بتصميم مخصص مع ضبط SEO ودعم فني سنة مجاني و3 تعديلات: 9,900 ريال." },
      { href: "/packages/website-comprehensive", title: "باقة الشركات الشاملة", text: "للشركات الكبيرة: موقع رسمي مخصص بالكامل مع لوحة تحكم كاملة وبريد رسمي واستضافة محلية ونطاق سعودي (.sa): 65,900 ريال." },
    ],
  },
  en: {
    servicesLead: "Specialists in introductory websites — a website that truly reflects your identity. From Riyadh, we build introductory websites only, and we do them well.",
    worksLead: "Real introductory websites that are live now. Open them and see the look before you order.",
    packagesLead: "Three company website packages paid once.",
    blogLead: "The articles are written in Arabic. Basic is 2,300 SAR, Professional is 9,900 SAR and Comprehensive is 65,900 SAR.",
    guides: "Guides",
    posts: "Articles",
    ask: "Ask about this service",
    services: [
      { href: "/en/packages/website-arabic", title: "Basic company package", text: "An official company website (Arabic + English) with a dashboard and free hosting: 2,300 SAR." },
      { href: "/en/packages/website-professional", title: "Professional company package", text: "An official website with a custom design, SEO, one year of free support and 3 revisions: 9,900 SAR." },
      { href: "/en/packages/website-comprehensive", title: "Comprehensive company package", text: "For large companies: a fully custom official website with a full dashboard, official email, local hosting and a Saudi (.sa) domain: 65,900 SAR." },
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
