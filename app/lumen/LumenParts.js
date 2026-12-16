/*
 * Markup adapted from Lumen, a free SaaS landing page template (HTML, GSAP, Lenis, Three.js).
 * Copyright (c) 2026 MiddleSugar7000, designed and built by Vantle (https://vantle.studio).
 * MIT License: see app/lumen/vendor/LICENSE and THIRD_PARTY_NOTICES.md.
 * Content replaced with Hassan's real content (introductory websites only). No invented reviews, logos or stats.
 */
import "./lumen.css";
import { prefix } from "@/lib/i18n";
import { MENU_NAV, navHref } from "@/lib/sitelinks";
import { PREVIOUS_WORK } from "@/lib/previous-work";
import { packagePath } from "@/lib/service-packages";
import { lumenCopy, fmt, PKG_AR, PKG_BI, addon, INTRO_FEATURES, SBC_NO } from "@/lib/lumen-copy";
import { FloatingButtons } from "../SiteChrome";
import LumenMotion from "./LumenMotion";

const digits = (s) => String(s || "").replace(/\D/g, "");
export const waLinkOf = (c) => (extra) => {
  const msg = c.contact?.message || "";
  return "https://wa.me/" + digits(c.contact?.whatsapp) + "?text=" + encodeURIComponent(extra ? msg + " - " + extra : msg);
};

// "نص {مميز}" -> نص <em>مميز</em>
export function Em({ text = "" }) {
  const parts = String(text).split(/(\{[^}]*\})/g).filter(Boolean);
  return parts.map((p, i) => (p.startsWith("{") ? <em key={i}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>));
}

export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="lm-arrow"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Minus = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 8h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
);
const WaIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z" /></svg>
);
const BrandMark = () => <img className="lm-brand-mark" src="/images/brand-mark-dark.svg" alt="" width="26" height="26" />;

const navLinks = (lang) => MENU_NAV.filter((i) => i.id !== "security" && i.id !== "app-store-development").map((i) => ({ href: navHref(i, lang), label: lang === "en" ? i.en : i.ar }));

export function LumenNav({ c, altPath = "/" }) {
  const L = lumenCopy(c.lang);
  const home = prefix(c.lang) || "/";
  const other = c.lang === "en" ? altPath : "/en" + (altPath === "/" ? "" : altPath);
  const links = navLinks(c.lang);
  return (
    <header className="lm-nav" id="lm-nav" data-nosnippet>
      <a href={home} className="lm-brand" aria-label={c.brand?.name}>
        <BrandMark />
        {c.brand?.name}
      </a>
      <nav className="lm-nav-links" aria-label={c.lang === "en" ? "Primary" : "القائمة الرئيسية"}>
        {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <div className="lm-nav-cta">
        <a href={other} className="lm-link lm-lang" hrefLang={c.lang === "en" ? "ar" : "en"}>{L.nav.lang}</a>
        <a href={waLinkOf(c)()} target="_blank" rel="noopener" className="lm-btn lm-btn-primary lm-btn-sm lm-magnetic">{L.nav.cta}</a>
        <details className="lm-menu">
          <summary className="lm-menu-btn" aria-label={L.nav.menu}><span /><span /></summary>
          <nav className="lm-menu-panel" aria-label={L.nav.menu}>
            {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <a href={other} hrefLang={c.lang === "en" ? "ar" : "en"}>{L.nav.lang}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function LumenFooter({ c }) {
  const L = lumenCopy(c.lang);
  const F = L.footer;
  const en = c.lang === "en";
  const p = prefix(c.lang);
  const wa = waLinkOf(c)();
  return (
    <footer className="lm-footer" data-nosnippet>
      <div className="lm-wrap">
        <div className="lm-foot-grid">
          <div>
            <a href={p || "/"} className="lm-brand"><BrandMark />{c.brand?.name}</a>
            <p>{F.desc}</p>
            <a href={p ? "/verify-certificate?lang=en" : "/verify-certificate"} className="lm-status"><i className="lm-live" />{F.status}</a>
          </div>
          <div><h5>{F.site}</h5><ul>{navLinks(c.lang).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul></div>
          <div><h5>{F.packages}</h5><ul>
            <li><a href={packagePath(PKG_AR, c.lang)}>{en ? PKG_AR.title[1] : PKG_AR.title[0]}</a></li>
            <li><a href={packagePath(PKG_BI, c.lang)}>{en ? PKG_BI.title[1] : PKG_BI.title[0]}</a></li>
            <li><a href={p + "/packages#addons"}>{F.addons}</a></li>
          </ul></div>
          <div><h5>{F.contact}</h5><ul>
            <li><a href={wa} target="_blank" rel="noopener">{F.wa}</a></li>
            <li><a href={"tel:+966" + digits(c.contact?.phone).replace(/^0/, "")}>{F.call}</a></li>
            <li><a href={p + "/contact"}>{F.contactPage}</a></li>
          </ul></div>
          <div><h5>{F.trust}</h5><ul>
            <li><a href={p ? "/verify-certificate?lang=en" : "/verify-certificate"}>{F.verify}</a></li>
            <li><a href="/certificates/sbc-ecommerce-certificate.pdf" target="_blank" rel="noopener">{F.cert}</a></li>
            <li><span dir="ltr">{SBC_NO}</span></li>
          </ul></div>
        </div>
      </div>
      <div className="lm-wordmark" aria-hidden="true">{F.wordmark}</div>
      <div className="lm-wrap lm-legal">
        <span>© {new Date().getFullYear()} {c.brand?.name}{c.footer?.city ? " · " + c.footer.city : ""}. {F.rights}</span>
        <span dir="ltr">hassandev.sa</span>
      </div>
    </footer>
  );
}

// الغلاف: الخلفية ثلاثية الأبعاد والهيدر والفوتر والحركة
export function LumenShell({ c, altPath, children, scene = true, page = "home" }) {
  const L = lumenCopy(c.lang);
  return (
    <div className="lm" dir={L.dir} lang={c.lang === "en" ? "en" : "ar"} data-page={page}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400&family=Instrument+Serif:ital@1&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" rel="stylesheet" />
      {scene && <canvas className="lm-gl" id="lm-gl" aria-hidden="true" />}
      <div className="lm-grain" aria-hidden="true" />
      <LumenNav c={c} altPath={altPath} />
      <main id="top">{children}</main>
      <LumenFooter c={c} />
      <FloatingButtons c={c} />
      <LumenMotion scene={scene} dir={L.dir} />
    </div>
  );
}

/* ---------- Pricing (section 10), shared by home, /packages and the package pages ---------- */
export function LumenPricing({ c, active = 0 }) {
  const L = lumenCopy(c.lang);
  const P = L.pricing;
  const en = c.lang === "en";
  const wa = waLinkOf(c);
  const email = addon("official-email"), local = addon("local-hosting-sa-domain"), dash = addon("site-dashboard"), content = addon("content-identity");
  const nm = (a) => (en ? a.en : a.ar), ds = (a) => (en ? a.descEn : a.descAr);
  const pk = [PKG_AR, PKG_BI];
  return (
    <section className="lm-pricing lm-solid" id="pricing">
      <span id="addons" className="lm-anchor" aria-hidden="true" />
      <div className="lm-wrap">
        <div className="lm-sec-head lm-center">
          <span className="lm-eyebrow">{P.eyebrow}</span>
          <h2 className="lm-h2" data-split><Em text={P.title} /></h2>
          <div className="lm-toggle" id="lm-billing" role="group" aria-label={P.pkgName} data-active={active}>
            <span className="lm-knob" />
            {P.toggle.map((t, i) => (
              <button key={t} type="button" className={i === active ? "act" : ""} data-period={i} aria-pressed={i === active}>{t}</button>
            ))}
          </div>
        </div>
        <div className="lm-plans" data-reveal>
          <article className="lm-plan">
            <h3>{P.leftName}</h3>
            <p className="lm-desc">{P.leftDesc}</p>
            <div className="lm-price"><b>{fmt(email.price)}</b><small>{P.leftUnit}</small></div>
            <ul>
              <li><Check /><span><strong>{nm(email)}</strong> · {fmt(email.price)}<br /><small>{ds(email)}</small></span></li>
              <li><Check /><span><strong>{nm(local)}</strong> · {fmt(local.price)}<br /><small>{ds(local)}</small></span></li>
            </ul>
            <a href={wa(P.leftName)} target="_blank" rel="noopener" className="lm-btn lm-btn-ghost">{P.ask}</a>
          </article>
          <article className="lm-plan lm-featured" data-plan>
            <h3>{P.pkgName} <span>{P.pkgBadge}</span></h3>
            {P.descs.map((d, i) => <p key={i} className="lm-desc" data-show={i} hidden={i !== active}>{d}</p>)}
            <div className="lm-price"><b data-m={PKG_AR.price} data-y={PKG_BI.price}>{fmt(pk[active].price)}</b><small>{P.once}</small></div>
            <ul>
              {INTRO_FEATURES.map(([lvl, ar, enT]) => (
                <li key={ar} data-level={lvl} hidden={lvl > active}><Check />{en ? enT : ar}</li>
              ))}
            </ul>
            {pk.map((p, i) => (
              <div key={p.slug} className="lm-plan-ctas" data-show={i} hidden={i !== active}>
                <a href={wa(en ? p.title[1] : p.title[0])} target="_blank" rel="noopener" className="lm-btn lm-btn-primary lm-magnetic"><WaIcon />{P.order}</a>
                <a href={packagePath(p, c.lang)} className="lm-plan-link">{P.details} <Arrow /></a>
              </div>
            ))}
          </article>
          <article className="lm-plan">
            <h3>{P.rightName}</h3>
            <p className="lm-desc">{P.rightDesc}</p>
            <div className="lm-price"><b>{fmt(dash.price)}</b><small>{P.rightUnit}</small></div>
            <ul>
              <li><Check /><span><strong>{nm(dash)}</strong> · {fmt(dash.price)}<br /><small>{ds(dash)}</small></span></li>
              <li><Minus /><span><strong>{nm(content)}</strong> · {en ? content.priceEn : content.priceAr}<br /><small>{ds(content)}</small></span></li>
            </ul>
            <a href={wa(P.rightName)} target="_blank" rel="noopener" className="lm-btn lm-btn-ghost">{P.ask}</a>
          </article>
        </div>
        <p className="lm-plans-note">{P.note}</p>
      </div>
    </section>
  );
}

export function LumenFaq({ c }) {
  const F = lumenCopy(c.lang).faq;
  return (
    <section className="lm-faq lm-solid lm-alt" id="faq">
      <div className="lm-wrap lm-faq-grid">
        <div className="lm-sec-head">
          <span className="lm-eyebrow">{F.eyebrow}</span>
          <h2 className="lm-h2" data-split><Em text={F.title} /></h2>
          <p className="lm-lead">{F.lead}</p>
        </div>
        <div className="lm-qas">
          {F.items.map(([q, a], i) => (
            <div key={q} className={"lm-qa" + (i === 0 ? " open" : "")}>
              <button type="button" aria-expanded={i === 0}>{q}<span className="lm-pm" /></button>
              <div className="lm-ans"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function faqJsonLd(c) {
  const F = lumenCopy(c.lang).faq;
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: F.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}

export function LumenCta({ c }) {
  const C = lumenCopy(c.lang).cta;
  return (
    <section className="lm-cta" id="cta" data-gl>
      <div className="lm-wrap lm-cta-inner">
        <span className="lm-eyebrow">{C.eyebrow}</span>
        <h2 data-split><Em text={C.title} /></h2>
        <p className="lm-lead" data-reveal-one>{lumenCopy(c.lang).specialty}</p>
        <div className="lm-cta-ctas" data-reveal>
          <a href={waLinkOf(c)()} target="_blank" rel="noopener" className="lm-btn lm-btn-primary lm-btn-lg lm-magnetic"><WaIcon />{C.wa}</a>
          <a href={(prefix(c.lang) || "") + "/packages"} className="lm-btn lm-btn-ghost lm-btn-lg">{C.packages}</a>
        </div>
        <small>{C.small}</small>
      </div>
    </section>
  );
}

export function WorkMarquee({ c }) {
  const en = c.lang === "en";
  const styles = [{}, { fontWeight: 600, letterSpacing: "-.04em" }, { fontSize: 23 }, { fontWeight: 600, fontSize: 17, letterSpacing: ".08em" }, { fontWeight: 500 }, { fontWeight: 600 }, { fontSize: 22 }];
  const items = PREVIOUS_WORK.map((w, i) => ({ id: w.id, name: en ? w.nameEn : w.nameAr, url: w.url, style: styles[i % styles.length], serif: i % 3 === 2 }));
  const row = (hidden) => items.map((w) => (
    <a key={w.id + (hidden ? "-d" : "")} className={"lm-logo" + (w.serif ? " lm-serif" : "")} style={w.style} href={w.url} target="_blank" rel="noopener" aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined}>
      <span className="lm-logo-dot" aria-hidden="true" />{w.name}
    </a>
  ));
  return (
    <section className="lm-logos" data-gl aria-label={lumenCopy(c.lang).logos}>
      <p>{lumenCopy(c.lang).logos}</p>
      <div className="lm-marquee"><div className="lm-marquee-track">{row(false)}{row(true)}</div></div>
    </section>
  );
}
