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
    packagesLead: "باقة الشركات والمؤسسات بـ 2,300 ريال، وباقة الأفراد بـ 320 ريال.",
    blogLead: "مقالات عن تصميم المواقع التعريفية وأسعارها. شركات 2,300 ريال · أفراد 320 ريال.",
    guides: "صفحات الشرح",
    posts: "المقالات",
    ask: "اطلب هذه الخدمة",
    services: [
      { href: "/packages/website-company", title: "باقة الشركات والمؤسسات", text: "موقع رسمي متكامل بعدة أقسام، عربي وإنجليزي، تصميم مخصص، لوحة تحكم، إيميل رسمي وتهيئة SEO: 2,300 ريال مرة واحدة." },
      { href: "/packages/website-introductory", title: "باقة الأفراد", text: "صفحة تعريفية واحدة بلغة واحدة وقالب جاهز، للأفراد فقط، مع دومين واستضافة للسنة الأولى وزر واتساب: 320 ريال مرة واحدة." },
    ],
  },
  en: {
    servicesLead: "Specialists in introductory websites — a website that truly reflects your identity. From Riyadh, we build introductory websites only, and we do them well.",
    worksLead: "Real introductory websites that are live now. Open them and see the look before you order.",
    packagesLead: "Companies & Establishments package for 2,300 SAR, and Individuals package for 320 SAR.",
    blogLead: "The articles are written in Arabic. Companies 2,300 SAR · Individuals 320 SAR.",
    guides: "Guides",
    posts: "Articles",
    ask: "Ask about this service",
    services: [
      { href: "/en/packages/website-company", title: "Companies & Establishments Package", text: "Complete multi-section official website in Arabic and English, custom design, dashboard, official email and full SEO: 2,300 SAR one-time." },
      { href: "/en/packages/website-introductory", title: "Individuals Package", text: "Single introductory page in one language on a ready-made template, for individuals only, with domain, hosting for the first year and WhatsApp: 320 SAR one-time." },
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
