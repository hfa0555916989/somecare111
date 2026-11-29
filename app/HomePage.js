import { getContent } from "@/lib/content";
import { localize, prefix, ui } from "@/lib/i18n";
import { SiteHeader, SiteFooter, SocialRow } from "./SiteChrome";
import { Icon, Hl, plain } from "./Icons";
import ContactForm from "./ContactForm";
import { turnstileSiteKey } from "@/lib/turnstile";
import { e164 } from "@/lib/attribution";
import { WorkWall } from "./PreviousWork";
import { HOME_LANDING } from "@/lib/home-landing";
import { homeSections } from "@/lib/home-sections";
import { PREVIOUS_WORK, PREVIOUS_WORK_COPY } from "@/lib/previous-work";
import { DEMO_URL } from "@/lib/demo-media";
import PriceAddendum from "./PriceAddendum";
import { ComparisonImages, StartsFromLinks } from "./PackageTiers";
import SbcCertificateBadge from "./SbcCertificateBadge";

// ترتيب بطاقات الرئيسية: الموقع التعريفي بجانب المتجر، ثم الموقع الخدمي، ثم البقية
const HOME_CARD_ORDER = ["intro-basic", "store-no-apps", "service-basic"];
function orderHomeCards(list = []) {
  const rank = (p) => {
    const i = HOME_CARD_ORDER.indexOf(cardPackageSlug(p));
    return i < 0 ? HOME_CARD_ORDER.length : i;
  };
  return list.map((p, i) => [p, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([p]) => p);
}
import { isBigStorePackage } from "@/lib/big-store";
import { PackagePoints, packageShowcase } from "./PackagePoints";
import { DemoCarousel } from "./StoreShowcase";
import { SecTag, Terminal, CodeCard, Frame, PackageVisual } from "./CodeParts";
import { cardPackageSlug, homeCardPoints, packageBySlug, packagePath } from "@/lib/service-packages";

// روابط النسختين لجوجل (hreflang)
export const homeAlternates = (lang) => ({
  canonical: lang === "en" ? "/en" : "/",
  languages: { "ar-SA": "/", en: "/en", "x-default": "/" },
});

const digits = (s) => String(s || "").replace(/\D/g, "");

function youtubeId(url) {
  const m = String(url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export function WaIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// الصفحة الرئيسية بالعربية (/) أو الإنجليزية (/en)
export default async function HomePage({ lang }) {
  const c = localize(await getContent(), lang);
  const t = ui(c.lang);
  const copy = homeSections(c.lang);
  const work = c.lang === "en" ? PREVIOUS_WORK_COPY.en : PREVIOUS_WORK_COPY.ar;
  const waLink = makeWaLink(c);
  const yt = youtubeId(c.video.url);
  const store = (c.packages || []).find(isBigStorePackage);
  const post = store ? packageShowcase(store)?.post : null;
  // ترقيم الأقسام بالترتيب الذي تظهر به
  let no = 0;
  const tag = (path) => <SecTag n={++no} path={path} />;

  return (
    <>
      <SiteHeader c={c} icon={<WaIcon size={18} />} />

      <main id="top">
        <section className="hero hero-code">
          {c.hero.image && <img className="hero-bg" src={c.hero.image} alt="" fetchPriority="high" />}
          <div className="hero-scrim" aria-hidden="true" />
          <div className="wrap hero-in">
            <div className="hero-text">
              <p className="hero-badge">{c.hero.badge}</p>
              <h1><Hl text={c.hero.title} /></h1>
              <SbcCertificateBadge lang={c.lang} />
              <p className="lead">{c.hero.subtitle}</p>
              <div className="cta-row">
                <a className="btn" href={waLink()} target="_blank" rel="noopener">
                  <WaIcon /> {c.hero.primaryButton}
                </a>
                <a className="btn btn-ghost" href="#previous-work">
                  {c.hero.secondaryButton}
                </a>
              </div>
              <ul className="hero-proof">
                {copy.proof(PREVIOUS_WORK.length).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <Terminal lines={copy.terminal} />
          </div>
        </section>

        {/* شريط الأسعار فوق حافة صورة الواجهة: أسعار الباقات كما هي، وبدون اشتراكات */}
        <div className="wrap stat-wrap">
          <div className="stats">
            {(c.packages || []).slice(0, 3).map((p) => (
              <div key={p.name} className="stat">
                <span className="stat-l">{p.name}</span>
                <p className="stat-v">{p.pricePrefix && <small className="stat-from">{p.pricePrefix}</small>}<strong>{p.price}</strong><span>{p.unit}</span></p>
              </div>
            ))}
            <div className="stat">
              <span className="stat-l">{copy.noSubs.label}</span>
              <p className="stat-v"><strong className="hl">0</strong><span>{copy.noSubs.note}</span></p>
            </div>
          </div>
        </div>

        {/* الأمن السيبراني صفحة مستقلة (/security)، ويُربط إليها من القائمة */}

        <section id="packages" className="sec">
          <div className="wrap">
            {tag("packages")}
            <div className="sec-head">
              <h2><Hl text={c.titles.packages} /></h2>
              <p className="sub">{c.titles.packagesSub}</p>
              <StartsFromLinks lang={c.lang} />
            </div>
            <div className="pk-grid">
              {orderHomeCards(c.packages).map((p, i) => {
                const slug = cardPackageSlug(p);
                return (
                <article key={i} id={isBigStorePackage(p) ? "big-store" : undefined} className={"pk pk-shot" + (slug ? " pk-linked" : "")}>
                  <PackageVisual p={p} lang={c.lang} />
                  {p.icon && <span className="ic-ring"><Icon name={p.icon} size={24} /></span>}
                  <div className="pk-body">
                    <div>
                      {p.label && <p className="pk-label">{p.label}</p>}
                      <h3>{slug ? <a className="pk-card-link" href={packagePath(slug, c.lang)}>{p.name}</a> : p.name}</h3>
                    </div>
                    {p.desc && <p className="pk-desc">{p.desc}</p>}
                    {slug ? (
                      <ul className="pk-key">
                        {homeCardPoints(slug, c.lang).map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    ) : (
                      <PackagePoints features={p.features} lang={c.lang} />
                    )}
                    {slug === "store-no-apps" && (
                      <a className="pk-upsell" href={packagePath("store-basic", c.lang)}>
                        {c.lang === "en" ? "With two iOS and Android apps: from 12,500 SAR" : "مع تطبيقين iOS وAndroid: يبدأ من 12,500 ريال"}
                      </a>
                    )}
                    <div className="pk-foot">
                      <p className="pk-price">
                        {p.pricePrefix && <small>{p.pricePrefix}</small>}
                        <strong>{p.price}</strong>
                        <span>{p.unit}</span>
                      </p>
                      {!slug && (
                        <a className="btn btn-sm" href={waLink(p.name)} target="_blank" rel="noopener">
                          {t.orderPackage}
                        </a>
                      )}
                    </div>
                    {slug ? (
                      <div className="pk-cta">
                        <a className="btn btn-sm" href={packagePath(slug, c.lang)}>
                          {c.lang === "en" ? "Package details" : "تفاصيل الباقة"}
                        </a>
                        <a className="btn btn-ghost btn-sm" href={`${prefix(c.lang)}/packages#tiers-${packageBySlug(slug).cat}`}>
                          {c.lang === "en" ? "All packages" : "عرض كل الباقات"}
                        </a>
                        <a className="pk-wa" href={waLink(p.name)} target="_blank" rel="noopener" aria-label={t.orderPackage}>
                          <WaIcon size={20} />
                        </a>
                      </div>
                    ) : (
                      p.url && (
                        <a className="more-link" href={p.url} target="_blank" rel="noopener">
                          {c.lang === "en" ? "Visit the site" : "زيارة الموقع"}
                        </a>
                      )
                    )}
                  </div>
                </article>
                );
              })}
            </div>
            <p className="pk-all">
              <a className="btn btn-ghost" href={`${prefix(c.lang)}/packages`}>
                {c.lang === "en" ? "Compare all packages and prices" : "قارن كل الباقات والأسعار"}
              </a>
            </p>
            <ComparisonImages lang={c.lang} compact />
          </div>
        </section>

        <section id="addons" className="sec">
          <div className="wrap narrow">
            {tag("addons")}
            <h2><Hl text={c.titles.addons} /></h2>
            {c.titles.addonsSub && <p className="sub">{c.titles.addonsSub}</p>}
            {(c.packages || []).some(isBigStorePackage) && (
              <p className="pk-included-note">
                {c.lang === "en"
                  ? "In every store package, starting from 8,500 SAR: payment gateway with Tabby and Tamara instalments, all shipping companies, domain and SSL, and a WhatsApp button your customers use to reach you. The store with two apps starts from 12,500 SAR."
                  : "داخل كل باقات المتجر التي تبدأ من 8,500 ريال: بوابة الدفع مع تابي وتمارا، وربط جميع شركات الشحن، والدومين وشهادة SSL، وزر واتساب يتواصل به عملاؤك معك. والمتجر مع تطبيقين يبدأ من 12,500 ريال."}
              </p>
            )}
            <div className="addons">
              {c.addons.map((a, i) => (
                <div key={i} className="addon">
                  {a.icon && <span className="ic-ring"><Icon name={a.icon} size={24} /></span>}
                  <div className="addon-txt">
                    <h3>{a.title}</h3>
                    {a.desc && <p>{a.desc}</p>}
                  </div>
                  <span className="addon-price">{a.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* تجربة المتجر: صور المتجر التجريبي ولوحة التحكم داخل إطار متصفح */}
        {store && (
          <section id="store-demo" className="sec">
            <div className="wrap">
              {tag("demo")}
              <div className="demo">
                <div className="demo-txt">
                  <h2><Hl text={copy.demo.title} /></h2>
                  <p className="sub">{copy.demo.text}</p>
                  <div className="cta-row">
                    <a className="btn" href={DEMO_URL} target="_blank" rel="noopener">{copy.demo.open}</a>
                  </div>
                  {post?.href && post?.title && (
                    <a className="more-link" href={post.href}>{copy.demo.blog}: {post.title}</a>
                  )}
                </div>
                <div className="demo-vis">
                  <Frame url={DEMO_URL}>
                    <DemoCarousel lang={c.lang} />
                  </Frame>
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="previous-work" className="sec">
          <div className="wrap">
            {tag("work")}
            <div className="sec-head">
              <h2><Hl text={copy.work} /></h2>
              <p className="sub">{work.lead}</p>
            </div>
            <WorkWall lang={c.lang} />
          </div>
        </section>

        <section id="process" className="sec">
          <div className="wrap">
            {tag("process")}
            <h2><Hl text={copy.process.title} /></h2>
            <div className="proc">
              <ol>
                {copy.process.steps.map((s, i) => (
                  <li key={s.fn}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <code dir="ltr">{s.fn}</code>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <CodeCard code={copy.code} />
            </div>
          </div>
        </section>

        <section id="features" className="sec">
          <div className="wrap">
            {tag("features")}
            <h2><Hl text={c.titles.features} /></h2>
            <div className="ft-grid">
              {c.features.map((f, i) => (
                <div key={i} className="ft">
                  <span className="ic-ring" aria-hidden="true"><Icon name={f.icon} size={22} /></span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {c.trust?.show !== false && c.trust?.title && (
          <section id="trust" className="sec">
            <div className="wrap">
              {tag("trust")}
              <div className="sec-head">
                <h2><Hl text={c.trust.title} /></h2>
                {c.trust.subtitle && <p className="sub">{c.trust.subtitle}</p>}
              </div>
              <div className="trust-grid">
                {(c.trust.points || []).map((p, i) => (
                  <div key={i} className="trust-card">
                    {p.icon && <span className="ic-ring" aria-hidden="true"><Icon name={p.icon} size={22} /></span>}
                    <div>
                      <h3>{p.title}</h3>
                      {p.desc && <p>{p.desc}</p>}
                    </div>
                  </div>
                ))}
              </div>
              {(c.trust.note || c.trust.button) && (
                <div className="trust-cta">
                  {c.trust.note && <p>{c.trust.note}</p>}
                  {c.trust.button && (
                    <a className="btn" href={waLink(c.trust.button)} target="_blank" rel="noopener">
                      <WaIcon /> {c.trust.button}
                    </a>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {c.about?.show !== false && c.about?.name && <About a={c.about} t={t} tag={tag("about")} />}

        {c.gallery.length > 0 && (
          <section id="gallery" className="sec">
            <div className="wrap">
              {tag("gallery")}
              <h2><Hl text={c.titles.gallery} /></h2>
              <div className="gal">
                {c.gallery.map((g, i) => (
                  <figure key={i}>
                    <a href={g.src} target="_blank" rel="noopener">
                      <img src={g.src} alt={g.caption || ""} loading="lazy" />
                    </a>
                    {g.caption && <figcaption>{g.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {c.video.url && (
          <section className="sec">
            <div className="wrap narrow">
              {tag("video")}
              <h2><Hl text={c.titles.video} /></h2>
              <div className="video">
                {yt ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${yt}`}
                    title="video"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <video src={c.video.url} controls playsInline preload="metadata" />
                )}
              </div>
            </div>
          </section>
        )}

        <section id="paths" className="sec">
          <div className="wrap">
            <div className="door-grid">
              {(lang === "en" ? HOME_LANDING.en : HOME_LANDING.ar).doors.map((door) => (
                <article key={door.href} className="door">
                  <span className="door-path" dir="ltr" aria-hidden="true">{door.href}</span>
                  <h2>{door.title}</h2>
                  <p>{door.text}</p>
                  <a className="btn btn-ghost btn-sm" href={`${prefix(lang)}${door.href}`}>{door.cta}</a>
                </article>
              ))}
            </div>
            <PriceAddendum lang={c.lang} />
          </div>
        </section>

        <Contact c={c} t={t} waLink={waLink} />
      </main>

      <SiteFooter c={c} />

    </>
  );
}

// رابط واتساب برسالة جاهزة، ويُلحق بها اسم الباقة أو الخدمة إن وُجد
export function makeWaLink(c) {
  const wa = digits(c.contact.whatsapp);
  return (extra) =>
    `https://wa.me/${wa}?text=${encodeURIComponent(extra ? `${c.contact.message} - ${extra}` : c.contact.message)}`;
}

// قسم «تواصل معنا» (يُستخدم أيضاً في صفحة الأمن السيبراني)
export function Contact({ c, t, waLink, service, heading = "h2", title }) {
  const sec = c.security || {};
  const showSecurity = sec.show !== false && !!sec.title;
  const H = heading;
  return (
    <section id="contact" className="contact">
      <div className="wrap narrow center">
        <H><Hl text={title || c.titles.contact} /></H>
        <p className="sub">{c.contact.availability}</p>
        <SbcCertificateBadge lang={c.lang} compact />
        <a className="btn btn-lg" href={waLink(service)} target="_blank" rel="noopener">
          <WaIcon size={26} /> {t.whatsapp} <span dir="ltr">{c.contact.phone}</span>
        </a>
        <p className="or">
          {t.callDirect} <a href={`tel:${e164(c.contact.phone) || "+966530779934"}`} dir="ltr">{c.contact.phone}</a>
        </p>
        {c.form?.show !== false && (
          <ContactForm
            title={c.form?.title}
            services={[...c.packages.map((p) => p.name), showSecurity ? plain(sec.navLabel || sec.title) : ""].filter(Boolean)}
            siteKey={turnstileSiteKey()}
            lang={c.lang}
          />
        )}
        <SocialRow c={c} />
      </div>
    </section>
  );
}

export function About({ a, t, heading = "h2", title, tag }) {
  const lines = String(a.bio || "").split("\n").filter((l) => l.trim());
  const H = heading;
  return (
    <section id="about" className="sec">
      <div className="wrap">
        {tag}
        <H><Hl text={title || a.title} /></H>
        <div className="about">
          {a.photo && (
            <div className="about-photo">
              <img src={a.photo} alt={a.name} loading="lazy" />
              {a.certNumber && (
                <p className="about-badge">
                  <span>{a.certTitle}</span>
                  <b dir="ltr">{a.certNumber}</b>
                  {a.certExpiry && <span>{t.certExpiry} {a.certExpiry}</span>}
                </p>
              )}
            </div>
          )}
          <div className="about-txt">
            <h3>{a.name}</h3>
            {a.role && <p className="about-role">{a.role}</p>}
            {lines.map((l, i) => (
              <p key={i} className="about-bio">{l}</p>
            ))}
            {(a.highlights || []).length > 0 && (
              <ul className="about-hl">
                {a.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {(a.certImage || a.badgeImage) && (
          <div className="cert">
            <div className="cert-head">
              <span className="ic-ring"><Icon name="award" size={26} /></span>
              <div>
                <h3>{a.certTitle}</h3>
                {a.certText && <p>{a.certText}</p>}
              </div>
            </div>
            {(a.certNumber || a.certExpiry || a.verifyUrl) && (
              <div className="cert-facts">
                {a.certNumber && <span>{t.certNumber} <b dir="ltr">{a.certNumber}</b></span>}
                {a.certExpiry && <span>{t.certExpiry} <b>{a.certExpiry}</b></span>}
                {/^https?:\/\//i.test(a.verifyUrl || "") && (
                  <a href={a.verifyUrl} target="_blank" rel="noopener">{t.certVerify}</a>
                )}
              </div>
            )}
            {a.certImage && (
              <a className="cert-img" href={a.certImage} target="_blank" rel="noopener">
                <img src={a.certImage} alt={a.certTitle || t.certAlt} loading="lazy" />
              </a>
            )}
            {a.badgeImage && (
              <a className="cert-badge" href={a.badgeImage} target="_blank" rel="noopener">
                <img src={a.badgeImage} alt={t.badgeAlt} loading="lazy" />
              </a>
            )}
            {a.badgePdf && (
              <a className="btn btn-ghost btn-sm cert-pdf" href={a.badgePdf} target="_blank" rel="noopener" download>
                {t.badgePdf}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// باقة الأمن السيبراني للشركات (بالشراكة مع شركة الأمن السيبراني)
// heading: عنوان الصفحة h1 في صفحة الأمن السيبراني، و h2 في الصفحة الرئيسية
export function Security({ s, t, waLink, heading = "h2" }) {
  const H = heading;
  const p = s.partner || {};
  const httpUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
  const partnerUrl = httpUrl(p.url);
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  const services = list(s.services);
  const solutions = list(s.solutions).filter((x) => x.name);
  const steps = list(s.steps).filter((x) => x.title);
  const faq = list(s.faq).filter((x) => x.q && x.a);
  const gallery = list(s.gallery).filter((g) => g.src);
  return (
    <section id="security" className="sec sec-sec">
      <div className="wrap">
        {s.badge && <p className="hero-badge">{s.badge}</p>}
        <H className="sec-title"><Hl text={s.title} /></H>
        {s.subtitle && <p className="sub">{s.subtitle}</p>}

        {p.name && (
          <div className="partner">
            {p.logo && <img className="partner-logo" src={p.logo} alt={p.name} />}
            <div className="partner-txt">
              {p.headline ? (
                <>
                  <h3><Hl text={p.headline} /></h3>
                  {p.country && <small>{p.country}</small>}
                </>
              ) : (
                <>
                  <small>{t.partnerWith}</small>
                  <h3>{p.name}{p.country && <span> · {p.country}</span>}</h3>
                </>
              )}
              {p.text && <p>{p.text}</p>}
            </div>
            {(partnerUrl || p.profile) && (
              <div className="partner-links">
                {p.profile && (
                  <a className="btn btn-sm" href={p.profile} target="_blank" rel="noopener">{t.partnerProfile}</a>
                )}
                {partnerUrl && (
                  <a className="btn btn-ghost btn-sm" href={partnerUrl} target="_blank" rel="noopener">{t.partnerVisit}</a>
                )}
              </div>
            )}
          </div>
        )}

        {s.announcement ? (
          <a className="sec-announce" href={s.announcement} target="_blank" rel="noopener">
            <img src={s.announcement} alt={plain(p.headline || p.name || s.title)} loading="lazy" />
          </a>
        ) : (
          s.image && <img className="sec-cover" src={s.image} alt="" loading="lazy" />
        )}

        {services.length > 0 && (
          <div className="pk-grid">
            {services.map((x, i) => (
              <article key={i} className="pk">
                {x.image && <img className="pk-img" src={x.image} alt="" loading="lazy" />}
                <div className="pk-head">
                  {x.icon && <span className="ic-ring"><Icon name={x.icon} size={26} /></span>}
                  <h3>{x.title}</h3>
                </div>
                {x.desc && <p className="pk-desc">{x.desc}</p>}
                {list(x.points).length > 0 && (
                  <ul>
                    {list(x.points).map((pt, j) => <li key={j}>{pt}</li>)}
                  </ul>
                )}
                <div className="pk-actions">
                  <a className="btn btn-ghost btn-sm" href={waLink(x.title)} target="_blank" rel="noopener">
                    <WaIcon size={18} /> {t.orderService}
                  </a>
                  {httpUrl(x.url) && (
                    <a className="more-link" href={x.url} target="_blank" rel="noopener">{t.details}</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {solutions.length > 0 && (
          <>
            {s.solutionsTitle && <h3 className="sec-h3">{s.solutionsTitle}</h3>}
            <div className="sol-grid">
              {solutions.map((x, i) => (
                <div key={i} className="sol">
                  {x.image && <img src={x.image} alt={x.name} loading="lazy" />}
                  <b dir="ltr">{x.name}</b>
                  {x.desc && <p>{x.desc}</p>}
                  {httpUrl(x.url) && (
                    <a className="more-link" href={x.url} target="_blank" rel="noopener">{t.details}</a>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        <div className="sec-cols">
          {list(s.frameworks).length > 0 && (
            <div>
              {s.frameworksTitle && <h3 className="sec-h3">{s.frameworksTitle}</h3>}
              <div className="chips">
                {list(s.frameworks).map((f, i) => <span key={i} className="chip" dir="ltr">{f}</span>)}
              </div>
            </div>
          )}
          {list(s.credentials).length > 0 && (
            <div>
              {s.credentialsTitle && <h3 className="sec-h3">{s.credentialsTitle}</h3>}
              <div className="chips">
                {list(s.credentials).map((f, i) => <span key={i} className="chip" dir="ltr">{f}</span>)}
              </div>
            </div>
          )}
          {list(s.sectors).length > 0 && (
            <div>
              {s.sectorsTitle && <h3 className="sec-h3">{s.sectorsTitle}</h3>}
              <div className="chips">
                {list(s.sectors).map((f, i) => <span key={i} className="chip">{f}</span>)}
              </div>
            </div>
          )}
        </div>

        {steps.length > 0 && (
          <>
            {s.stepsTitle && <h3 className="sec-h3">{s.stepsTitle}</h3>}
            <ol className="steps">
              {steps.map((x, i) => (
                <li key={i}>
                  <span className="step-n">{i + 1}</span>
                  <div>
                    <b>{x.title}</b>
                    {x.desc && <p>{x.desc}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {faq.length > 0 && (
          <>
            {s.faqTitle && <h3 className="sec-h3">{s.faqTitle}</h3>}
            <div className="faq">
              {faq.map((x, i) => (
                <details key={i} open={i === 0}>
                  <summary>{x.q}</summary>
                  <p>{x.a}</p>
                </details>
              ))}
            </div>
          </>
        )}

        {gallery.length > 0 && (
          <div className="gal">
            {gallery.map((g, i) => (
              <figure key={i}>
                <a href={g.src} target="_blank" rel="noopener">
                  <img src={g.src} alt={g.caption || ""} loading="lazy" />
                </a>
                {g.caption && <figcaption>{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {(s.price || s.button) && (
          <div className="sec-cta">
            {s.price && (
              <p className="pk-price">
                {s.priceLabel && <small>{s.priceLabel}</small>}
                <strong>{s.price}</strong>
              </p>
            )}
            {s.priceNote && <p className="sec-note">{s.priceNote}</p>}
            {s.button && (
              <a className="btn" href={waLink(plain(s.navLabel || s.title))} target="_blank" rel="noopener">
                <WaIcon /> {s.button}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
