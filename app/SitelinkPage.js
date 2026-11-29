import { getContent } from "@/lib/content";
import { localize, prefix, ui } from "@/lib/i18n";
import { siteUrl } from "@/lib/defaults";
import { isBigStorePackage } from "@/lib/big-store";
import { SEO_PAGES } from "@/lib/seo-pages";
import { DEMO_ADMIN_URL, DEMO_EMAIL, DEMO_PASSWORD, DEMO_URL } from "@/lib/demo-media";
import { breadcrumbJsonLd, navItem } from "@/lib/sitelinks";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { Icon } from "./Icons";
import { About, Contact, makeWaLink, WaIcon } from "./HomePage";
import { PackagePoints, PackagePrice, StoreShowcase, packageShowcase } from "./PackagePoints";
import PriceAddendum from "./PriceAddendum";
import { DemoGallery } from "./StoreShowcase";
import PreviousWork from "./PreviousWork";
import StoreCare from "./StoreCare";
import PackageTiers, { ComparisonImages, StartsFromLinks, SupportTiers } from "./PackageTiers";
import { cardPackageSlug, packagePath, storeCardFeatures } from "@/lib/service-packages";

const COPY = {
  ar: {
    servicesLead: "أبني من الرياض أربعة مسارات واضحة: موقع يعرّف بنشاطك، تطبيق جوال، متجر إلكتروني مع تطبيق، وخدمات أمن سيبراني للشركات.",
    worksLead: "هذه نماذج حقيقية من المتجر التجريبي ولوحة التحكم، لترى الواجهة والطلب والإدارة قبل أن تطلب التنفيذ.",
    packagesLead: "اختر الباقة المناسبة، والدفع مرة واحدة بدون اشتراكات.",
    blogLead: "مقالات عن انشاء المتاجر والمواقع وأسعارها. المتجر الإلكتروني بـ 8,500 ريال بدون اشتراكات، والموقع التعريفي بـ 2,300 ريال.",
    guides: "صفحات الشرح",
    posts: "المقالات",
    demoLogin: "دخول لوحة التحكم التجريبية",
    email: "البريد",
    password: "كلمة المرور",
    openDemo: "افتح المتجر التجريبي",
    openAdmin: "لوحة التحكم",
    ask: "اطلب هذه الخدمة",
    services: [
      { href: "/packages", title: "مواقع تعريفية", text: "موقع يعرض خدمتك ورقم التواصل ونموذج الطلب يبدأ من 2,300 ريال، مناسب إن لم تكن تبيع منتجات بسلة شراء." },
      { href: "/app-design-saudi", title: "تطبيقات الجوال", text: "موقع خدمي مع تطبيق iOS وAndroid ولوحة تحكم يبدأ من 11,300 ريال مرة واحدة." },
      { href: "/create-online-store", title: "متجر إلكتروني مع تطبيق", text: "منتجات غير محدودة، سلة، ولوحة تحكم. المتجر بدون تطبيقات يبدأ من 8,500 ريال مرة واحدة بدون اشتراكات، والمتجر مع تطبيقين iOS وAndroid يبدأ من 12,500 ريال، مع ربط الدفع والشحن، واستضافة ودعم فني لسنة ودومين مجاناً." },
      { href: "/security", title: "الأمن السيبراني", text: "خدمات الأمن للشركات بالشراكة مع فريق متخصص، في صفحة مستقلة بتفاصيلها وعرضها." },
    ],
  },
  en: {
    servicesLead: "Four clear paths from Riyadh: a business website, a mobile app, an online store with an app, and enterprise cybersecurity.",
    worksLead: "Real screenshots of the demo store and its admin panel, so you can see the shop, the cart and the dashboard before you order.",
    packagesLead: "Pick the package that fits you. Pay once, no subscriptions.",
    blogLead: "The articles are written in Arabic. The online store is 8,500 SAR with no subscriptions, and a business website is 2,300 SAR.",
    guides: "Guides",
    posts: "Articles",
    demoLogin: "Demo admin login",
    email: "Email",
    password: "Password",
    openDemo: "Open the live demo store",
    openAdmin: "Admin panel",
    ask: "Ask about this service",
    services: [
      { href: "/en/packages", title: "Business websites", text: "A site from 2,300 SAR that presents your service, phone number and inquiry form when you are not selling through a cart." },
      { href: "/app-design-saudi", title: "Mobile apps", text: "A service website with an iOS and Android app and a dashboard, starting from 11,300 SAR once." },
      { href: "/create-online-store", title: "Online store with an app", text: "Unlimited products, cart and admin panel. A store without apps starts from 8,500 SAR once with no subscriptions, and a store with two iOS and Android apps starts from 12,500 SAR, with payment and shipping integration, a free year of hosting and support, and a free domain." },
      { href: "/en/security", title: "Cybersecurity", text: "Enterprise security services with a specialist partner, on their own page with the offer details." },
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

function DemoAccess({ lang }) {
  const t = COPY[lang] || COPY.ar;
  return (
    <aside className="demo-login">
      <p>{t.demoLogin}</p>
      <p>
        {t.email}: <b dir="ltr">{DEMO_EMAIL}</b>
      </p>
      <p>
        {t.password}: <b dir="ltr">{DEMO_PASSWORD}</b>
      </p>
      <a href={DEMO_URL} target="_blank" rel="noopener">
        {t.openDemo}
      </a>
      {" · "}
      <a href={DEMO_ADMIN_URL} target="_blank" rel="noopener">
        {t.openAdmin}
      </a>
    </aside>
  );
}

function BlogList({ lang }) {
  const t = COPY[lang] || COPY.ar;
  const posts = SEO_PAGES.filter((p) => p.kind === "post");
  const guides = SEO_PAGES.filter((p) => p.kind === "landing");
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
                <DemoGallery lang={c.lang} />
                <DemoAccess lang={c.lang} />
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
                <div className="pk-grid">
                  {(c.packages || []).map((p, i) => {
                    const slug = cardPackageSlug(p);
                    return (
                    <article key={i} id={isBigStorePackage(p) ? "big-store" : undefined} className={"pk" + (p.featured ? " pk-featured" : "") + (slug ? " pk-linked" : "")}>
                      <div className="pk-head">
                        {p.icon && (
                          <span className="ic-ring">
                            <Icon name={p.icon} size={26} />
                          </span>
                        )}
                        <div>
                          {p.label && <p className="pk-label">{p.label}</p>}
                          <h2>{slug ? <a className="pk-card-link" href={packagePath(slug, c.lang)}>{p.name}</a> : p.name}</h2>
                        </div>
                      </div>
                      <PackagePrice p={p} />
                      {p.desc && <p className="pk-desc">{p.desc}</p>}
                      <PackagePoints features={slug === "store-no-apps" ? storeCardFeatures(p.features, c.lang) : p.features} lang={c.lang} />
                      <StoreShowcase data={packageShowcase(p)} lang={c.lang} />
                      <a className={"btn" + (p.featured ? "" : " btn-ghost")} href={wa(p.name)} target="_blank" rel="noopener">
                        {t.orderPackage}
                      </a>
                    </article>
                    );
                  })}
                </div>
                <PackageTiers lang={c.lang} />
                <ComparisonImages lang={c.lang} />
                <SupportTiers lang={c.lang} />
              </>
            )}
            {id === "blog" && <BlogList lang={c.lang} />}
          </div>
        )}
        {id === "packages" && <StoreCare lang={c.lang} />}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <SiteFooter c={c} />
    </>
  );
}
