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
import { DEMO_FRAME_LABEL } from "@/lib/demo-media";
import SbcCertificateBadge from "./SbcCertificateBadge";
import { DiscountBanner, OfferPrice } from "./OfferPrice";

// ترتيب بطاقات الرئيسية: باقتا الموقع التعريفي (عربي، ثم عربي وإنجليزي)
const HOME_CARD_ORDER = ["website-arabic"];
function orderHomeCards(list = []) {
  const rank = (p) => {
    const i = HOME_CARD_ORDER.indexOf(cardPackageSlug(p));
    return i < 0 ? HOME_CARD_ORDER.length : i;
  };
  return list.map((p, i) => [p, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([p]) => p);
}
import { isBigStorePackage } from "@/lib/big-store";
import { PackagePoints, packageShowcase } from "./PackagePoints";
import { DemoCarousel, LazyDemoVideo } from "./StoreShowcase";
import { SecTag, Terminal, Frame, PackageVisual } from "./CodeParts";
import { SPECIALTY, cardPackageSlug, homeCardPoints, packagePath } from "@/lib/service-packages";
import AllPackagesButton from "./AllPackagesButton";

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
  // ترقيم الأقسام بالترتيب الذي تظهر به
  let no = 0;
  const tag = (path) => <SecTag n={++no} path={path} />;

  return (
    <>
      <SiteHeader c={c} icon={<WaIcon size={18} />} />
      <DiscountBanner lang={c.lang} orderHref={waLink(c.lang === "en" ? "Discounts" : "الخصومات")} />

      <main id="top">
        <section className="hero hero-code">
          {c.hero.image && <img className="hero-bg" src={c.hero.image} alt="" fetchPriority="high" />}
          <div className="hero-scrim" aria-hidden="true" />
          <div className="wrap hero-in">
            <div className="hero-text">
              <p className="hero-badge">{c.hero.badge}</p>
              <h1><Hl text={c.hero.title} /></h1>
              <p className="hero-specialty">{c.lang === "en" ? SPECIALTY.en : SPECIALTY.ar}</p>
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

        <section id="packages" className="sec">
          <div className="wrap">
            {tag("packages")}
            <div className="sec-head">
              <h2><Hl text={c.titles.packages} /></h2>
              <p className="sub">{c.titles.packagesSub}</p>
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
                    <div className="pk-foot">
                      <p className="pk-price">
                        {p.pricePrefix && <small>{p.pricePrefix}</small>}
                        <OfferPrice slug={slug} regular={p.price} unit={p.unit} lang={c.lang} />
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
            <AllPackagesButton lang={c.lang} />
          </div>
        </section>

        {c.addons?.length > 0 && <section id="addons" className="sec">
          <div className="wrap narrow">
            {tag("addons")}
            <h2><Hl text={c.titles.addons} /></h2>
            {c.titles.addonsSub && <p className="sub">{c.titles.addonsSub}</p>}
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
        </section>}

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

// قسم «تواصل معنا»
export function Contact({ c, t, waLink, service, heading = "h2", title }) {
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
            services={c.packages.map((p) => p.name).filter(Boolean)}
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
  // رقم وثيقة العمل الحر يظهر مرة واحدة في بطاقة الوثيقة، فلا يتكرر في النقاط
  const hasCert = !!(a.certImage || a.badgeImage);
  const highlights = (a.highlights || []).filter((h) => !(hasCert && /عمل حر|freelance/i.test(String(h))));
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
            </div>
          )}
          <div className="about-txt">
            <h3>{a.name}</h3>
            {a.role && <p className="about-role">{a.role}</p>}
            {lines.map((l, i) => (
              <p key={i} className="about-bio">{l}</p>
            ))}
            {highlights.length > 0 && (
              <ul className="about-hl">
                {highlights.map((h, i) => (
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
