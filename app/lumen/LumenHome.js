/*
 * Home page: the 13 sections of the Lumen template, in the same order.
 * Adapted from Lumen (c) 2026 MiddleSugar7000 / Vantle, MIT License (app/lumen/vendor/LICENSE).
 */
import { getContent } from "@/lib/content";
import { localize, prefix } from "@/lib/i18n";
import { homeSections } from "@/lib/home-sections";
import { lumenCopy, fmt, PKG_AR, FL_NO } from "@/lib/lumen-copy";
import { LumenShell, LumenPricing, LumenFaq, LumenCta, WorkMarquee, Em, Arrow, Check, waLinkOf, faqJsonLd } from "./LumenParts";

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45c6.55 0 11.89-5.34 11.89-11.89S18.6 0 12.05 0zm5.42 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49 2.48 1.07 2.98.86 3.52.8.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" /></svg>
);

function Hero({ c, L }) {
  const H = L.hero;
  const p = prefix(c.lang);
  return (
    <section className="lm-hero" data-gl>
      <div className="lm-wrap lm-hero-inner">
        <div className="lm-hero-copy">
          <a href={p ? "/verify-certificate?lang=en" : "/verify-certificate"} className="lm-launch" data-hero-fade><b>{H.pill}</b> {H.pillText}<Arrow /></a>
          <h1 className="lm-display"><Em text={c.hero.title} /></h1>
          <p className="lm-specialty" data-hero-fade>{L.specialty}</p>
          <p className="lm-lead" data-hero-fade>{c.hero.subtitle}</p>
          <div className="lm-hero-ctas" data-hero-fade>
            <a href={waLinkOf(c)()} target="_blank" rel="noopener" className="lm-btn lm-btn-primary lm-btn-lg lm-magnetic"><WaIcon />{c.hero.primaryButton}</a>
            <a href="#pricing" className="lm-btn lm-btn-ghost lm-btn-lg">{H.ctaPackages}</a>
            <div className="lm-proof">
              <span className="lm-proof-ic" aria-hidden="true"><Check /></span>
              <div><strong>{H.proofStrong}</strong><br />{H.proofText}</div>
            </div>
          </div>
        </div>
        <div className="lm-telemetry" data-hero-fade>
          {H.telemetry.map((t) => (
            <div key={t.label}>
              <span>{t.live && <i className="lm-live" />}{t.label}</span>
              <b>{t.value}{t.unit && <small>{t.unit}</small>}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="lm-scroll-cue" aria-hidden="true"><i />{L.scroll}</div>
    </section>
  );
}

function Statement({ c, L }) {
  const S = L.statement;
  return (
    <section className="lm-statement" data-gl>
      <div className="lm-wrap">
        <span className="lm-eyebrow">{S.eyebrow}</span>
        <p className="lm-fill-text"><Em text={S.text} /></p>
        <div className="lm-statement-foot">
          <img src="/images/brand-mark-dark.svg" alt="" width="40" height="40" />
          <span><b>{S.name}</b><br />{S.role}</span>
        </div>
      </div>
    </section>
  );
}

function Morph({ L }) {
  return (
    <section className="lm-morph" id="platform" data-gl>
      <div className="lm-wrap lm-morph-inner">
        <div className="lm-stages">
          {L.stages.map((s, i) => (
            <div key={i} className={"lm-stage" + (i === 0 ? " on" : "")} data-stage={i}>
              <span className="lm-num">{s.num}</span>
              <h3><Em text={s.title} /></h3>
              <p>{s.text}</p>
              {s.chips && <div className="lm-chips">{s.chips.map((ch) => <span key={ch} className="lm-chip"><i />{ch}</span>)}</div>}
              {s.stat && <div className="lm-stat"><b>{s.stat[0]}</b><span dangerouslySetInnerHTML={{ __html: s.stat[1] }} /></div>}
            </div>
          ))}
        </div>
      </div>
      <div className="lm-hud" aria-hidden="true">
        {L.hud.map(([st, b, rest, pos, warm], i) => {
          const style = Object.fromEntries(pos.split(";").map((kv) => kv.split(":")));
          return <span key={i} className={"lm-tag" + (warm ? " lm-warm" : "")} data-hud={st} style={style} dir="ltr"><i /><b>{b}</b> {rest}</span>;
        })}
      </div>
      <div className="lm-rail" aria-hidden="true"><span id="lm-railNum">01</span><span className="lm-rail-bar"><i id="lm-railBar" /></span><span>03</span></div>
    </section>
  );
}

function Bento({ L }) {
  const B = L.bento;
  return (
    <section className="lm-features lm-solid lm-edge" id="features">
      <div className="lm-wrap">
        <div className="lm-sec-head lm-split">
          <h2 className="lm-h2" data-split><Em text={B.title} /></h2>
          <p className="lm-lead" data-reveal-one>{B.lead}</p>
        </div>
        <div className="lm-bento" data-reveal>
          <article className="lm-cell lm-spot lm-s4">
            <div className="lm-lat">
              <div className="lm-panel lm-lat-chart lm-identity">
                <div className="lm-lat-top">
                  <div><span>{B.identity.kicker}</span><br /><b className="lm-specimen">Aa <span>أب</span></b></div>
                  <span className="lm-pill-ok"><i className="lm-live" />SVG · RTL</span>
                </div>
                <div className="lm-swatches" aria-hidden="true">
                  <i style={{ background: "#d4a84b" }} /><i style={{ background: "#f3d98b" }} /><i style={{ background: "#0b1628" }} /><i style={{ background: "#12151c" }} /><i style={{ background: "#f4f5f7" }} />
                </div>
              </div>
              <ul className="lm-panel lm-regions" aria-label={B.identity.pagesLabel}>
                {B.identity.pages.map((pg, i) => <li key={pg}>{pg} <span dir="ltr">/{["", "about", "services", "contact"][i]}</span><em style={{ "--w": [92, 64, 78, 50][i] + "%" }} /></li>)}
              </ul>
            </div>
            <div className="lm-txt"><h3>{B.identity.h}</h3><p>{B.identity.p}</p></div>
          </article>
          <article className="lm-cell lm-spot lm-s2">
            <div className="lm-ring-wrap"><div className="lm-ring">
              <svg viewBox="0 0 160 160" aria-hidden="true">
                <defs><linearGradient id="lmRingG" x1="0" x2="1"><stop offset="0" stopColor="#f3d98b" /><stop offset="1" stopColor="#d4a84b" /></linearGradient></defs>
                <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="8" />
                <circle className="lm-ring-arc" cx="80" cy="80" r="70" fill="none" stroke="url(#lmRingG)" strokeWidth="8" strokeLinecap="round" />
              </svg>
              <div className="lm-val"><div><b>{B.ring.v}</b><span>{B.ring.s}</span></div></div>
            </div></div>
            <div className="lm-txt"><h3>{B.ring.h}</h3><p>{B.ring.p}</p></div>
          </article>
          <article className="lm-cell lm-spot lm-s2">
            <div className="lm-panel lm-router">
              <svg viewBox="0 0 300 170" aria-hidden="true">
                {[30, 85, 140].map((y, i) => <path key={i} id={"lmw" + i} className="lm-wire" d={"M150,85 C200,85 200," + y + " 236," + y} />)}
                {[30, 85, 140].map((y, i) => <circle key={"d" + i} r="3" fill="#f3d98b" className="lm-dot-travel" style={{ offsetPath: "path('M150,85 C200,85 200," + y + " 236," + y + "')", animationDelay: i * 0.6 + "s" }} />)}
                <g className="lm-node lm-hub"><rect x="74" y="66" width="76" height="38" rx="10" /><text x="112" y="90" textAnchor="middle">{B.devices.hub}</text></g>
                {B.devices.nodes.map((n, i) => <g key={n} className="lm-node"><rect x="236" y={[14, 69, 124][i]} width="58" height="32" rx="9" /><text x="265" y={[34, 89, 144][i]} textAnchor="middle">{n}</text></g>)}
              </svg>
            </div>
            <div className="lm-txt"><h3>{B.devices.h}</h3><p>{B.devices.p}</p></div>
          </article>
          <article className="lm-cell lm-spot lm-s2">
            <div className="lm-panel lm-code" id="lm-codeType" dir="ltr" aria-hidden="true" />
            <div className="lm-txt"><h3>{B.code.h}</h3><p>{B.code.p}</p></div>
          </article>
          <article className="lm-cell lm-spot lm-s2">
            <div className="lm-panel" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <div className="lm-bars" id="lm-bars" aria-hidden="true" />
              <div className="lm-bars-meta"><span>{B.seo.meta[0]}</span><b dir="ltr">{B.seo.meta[1]}</b></div>
            </div>
            <div className="lm-txt"><h3>{B.seo.h}</h3><p>{B.seo.p}</p></div>
          </article>
          <article className="lm-cell lm-spot lm-s3">
            <div className="lm-leak" />
            <div className="lm-panel lm-toggles" id="lm-toggles">
              {B.toggles.items.map(([t, on, flip]) => <div key={t} className="lm-tg">{t} <span className={"lm-sw" + (on ? " on" : "")} data-flip={flip ? "" : undefined} /></div>)}
            </div>
            <div className="lm-txt"><h3>{B.toggles.h}</h3><p>{B.toggles.p}</p></div>
          </article>
          <article className="lm-cell lm-spot lm-s3">
            <div className="lm-panel lm-budget">
              <div className="lm-budget-top"><b id="lm-spend" data-to={PKG_AR.price}>{fmt(PKG_AR.price)}</b><span>{B.price.of}</span></div>
              <div className="lm-meter"><i /><u /></div>
              <div className="lm-budget-rows">
                {B.price.rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
              </div>
            </div>
            <div className="lm-txt"><h3>{B.price.h}</h3><p>{B.price.p}</p></div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Console({ L }) {
  const C = L.console;
  const ic = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="2" stroke="currentColor" strokeWidth="1.3" /><path d="M5.5 6h5M5.5 8.5h5M5.5 11h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>;
  return (
    <section className="lm-console lm-solid" id="console">
      <div className="lm-wrap">
        <div className="lm-sec-head lm-center">
          <span className="lm-eyebrow">{C.eyebrow}</span>
          <h2 className="lm-h2" data-split><Em text={C.title} /></h2>
          <p className="lm-lead" data-reveal-one>{C.lead}</p>
        </div>
        <div className="lm-mock-stage">
          <div className="lm-mock" id="lm-mock">
            <div className="lm-mock-bar"><i /><i /><i />
              <span className="lm-mock-url" dir="ltr"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.3" /><path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="currentColor" strokeWidth="1.3" /></svg>{C.url}</span>
            </div>
            <div className="lm-mock-body">
              <aside className="lm-mock-side">
                <div className="lm-ws"><i />{C.client}</div>
                {C.side.map((s, i) => <a key={s} className={i === 0 ? "act" : ""}>{ic}{s}</a>)}
                <div className="lm-sep" />
                <small>{C.sideLabel}</small>
                <a>{PKG_AR.title[L.dir === "rtl" ? 0 : 1]}</a><a>{L.dir === "rtl" ? "موقع تعريفي عربي وإنجليزي" : "Arabic + English introductory website"}</a>
              </aside>
              <div className="lm-mock-main">
                <div className="lm-mock-h"><h4>{C.h4} <span>{C.h4s}</span></h4><div className="lm-mock-tabs"><span className="act">{C.tabs[0]}</span><span>{C.tabs[1]}</span></div></div>
                <div className="lm-kpis">
                  {C.kpis.map(([k, v, e]) => <div key={k} className="lm-kpi"><span>{k}</span><b>{v}</b>{e && <em>{e}</em>}</div>)}
                </div>
                <div className="lm-chart-card">
                  <header><b>{C.itemsTitle}</b><span className="lm-legend"><span><i style={{ background: "#d4a84b" }} />{C.itemsNote}</span></span></header>
                  <ul className="lm-quote-items">{C.items.map((it) => <li key={it}><Check />{it}</li>)}</ul>
                </div>
                <div className="lm-table">
                  <div className="lm-tr lm-th"><span>{C.th[0]}</span><span>{C.th[1]}</span><span>{C.th[2]}</span></div>
                  {C.rows.map(([n, st, pr, warm]) => <div key={n} className="lm-tr"><span>{n}</span><span className={"lm-st" + (warm ? " lm-warm" : "")}><i />{st}</span><span className="lm-mono">{pr}</span></div>)}
                </div>
              </div>
            </div>
            <div className="lm-mock-fade" />
          </div>
          <div className="lm-float lm-f1" data-speed="1.4"><span className="lm-ic"><Check /></span><div><b>{C.f1[0]}</b><span>{C.f1[1]}</span></div></div>
          <div className="lm-float lm-f2" data-speed="-1.2"><span className="lm-ic lm-warm">{ic}</span><div><b>{C.f2[0]}</b><span dir="ltr">{C.f2[1]}</span></div></div>
        </div>
      </div>
    </section>
  );
}

function Stats({ L }) {
  const S = L.stats;
  return (
    <section className="lm-stats lm-solid lm-alt">
      <div className="lm-giant" aria-hidden="true" data-speed="0.6">{S.giant}</div>
      <div className="lm-wrap lm-stat-grid" data-reveal>
        {S.items.map((it, i) => it.placeholder ? (
          <div key={i} className="lm-placeholder-stat"><b>—</b><p className="lm-ph">{it.placeholder}</p></div>
        ) : (
          <div key={i}><b><span data-count={it.n}>{it.n}</span></b><p>{it.p}</p></div>
        ))}
      </div>
    </section>
  );
}

function StepVisual({ i, L }) {
  const rtl = L.dir === "rtl";
  if (i === 0) return (
    <div className="lm-visual"><div className="lm-dots" />
      <div className="lm-term" id="lm-term" dir="ltr">
        <div className="lm-bar"><i /><i /><i /></div>
        <div className="lm-ln"><span className="lm-k">$</span> <span className="lm-w">understand</span>(business)</div>
        <div className="lm-ln">→ activity <span className="lm-g">✓</span></div>
        <div className="lm-ln">→ customers <span className="lm-g">✓</span></div>
        <div className="lm-ln">→ visitor goal <span className="lm-g">✓</span></div>
        <div className="lm-ln">→ identity: colors, logo, fonts <span className="lm-g">✓</span></div>
        <div className="lm-ln"><span className="lm-g">ready</span> for <span className="lm-w">quote()</span></div>
      </div>
    </div>
  );
  if (i === 1) {
    const rows = rtl ? [["الباقة", "8%", "30%"], ["الاستضافة", "38%", "18%"], ["التعديلات", "56%", "12%"], ["الدفعات", "68%", "24%", true], ["الموافقة", "92%", "8%", true]] : [["Package", "8%", "30%"], ["Hosting", "38%", "18%"], ["Revisions", "56%", "12%"], ["Payments", "68%", "24%", true], ["Approval", "92%", "8%", true]];
    return (
      <div className="lm-visual lm-obsv">
        {rows.map(([n, l, w, hot]) => <div key={n} className="lm-trace"><span>{n}</span><u className={hot ? "lm-hot" : ""} style={{ "--l": l, "--w": w }} /></div>)}
        <div className="lm-summary"><span>{rtl ? "عرض سعر رسمي" : "Official quote"}</span><span>{rtl ? "موافقة من الجوال" : "Approved from phone"} <b>✓</b></span></div>
      </div>
    );
  }
  if (i === 2) return (
    <div className="lm-visual lm-preview"><div className="lm-dots" />
      <div className="lm-browser" dir="ltr">
        <div className="lm-bar"><i /><i /><i /><span>preview link</span></div>
        <div className="lm-skel"><i style={{ width: "38%" }} /><i style={{ width: "72%" }} /><i style={{ width: "56%" }} /><div><b /><b /><b /></div></div>
      </div>
    </div>
  );
  return (
    <div className="lm-visual"><div className="lm-dots" />
      <div className="lm-term lm-in-static" dir="ltr">
        <div className="lm-bar"><i /><i /><i /></div>
        <div className="lm-ln"><span className="lm-k">$</span> <span className="lm-w">launch</span>(site)</div>
        <div className="lm-ln">→ build <span className="lm-g">done</span></div>
        <div className="lm-ln">→ https <span className="lm-g">✓</span></div>
        <div className="lm-ln">→ global hosting <span className="lm-g">✓</span></div>
        <div className="lm-ln"><span className="lm-g">Live</span> on <span className="lm-w">your-domain</span></div>
        <div className="lm-ln">revisions left: <span className="lm-w">3</span></div>
      </div>
    </div>
  );
}

function Steps({ c, L }) {
  const P = homeSections(c.lang).process;
  return (
    <section className="lm-steps lm-solid" id="process">
      <div className="lm-wrap">
        <div className="lm-sec-head">
          <span className="lm-eyebrow">{L.steps.eyebrow}</span>
          <h2 className="lm-h2" data-split><Em text={L.steps.title} /></h2>
        </div>
        <div className="lm-stack">
          {P.steps.map((s, i) => (
            <article key={s.fn} className="lm-stack-card">
              <div>
                <span className="lm-idx">{L.steps.step} {String(i + 1).padStart(2, "0")} · <code dir="ltr">{s.fn}</code></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <StepVisual i={i} L={L} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Voices({ L }) {
  const V = L.voices;
  const card = (k, big, hidden) => (
    <figure key={k} className={"lm-quote lm-ph-card" + (big ? " lm-big" : "")} aria-hidden={hidden || undefined}>
      <p>{V.placeholder}</p>
      <footer><span className="lm-ph-avatar" aria-hidden="true" /><div>{V.who}<span>{V.role}</span></div></footer>
    </figure>
  );
  return (
    <section className="lm-voices lm-solid lm-alt">
      <div className="lm-wrap">
        <div className="lm-sec-head lm-center">
          <span className="lm-eyebrow">{V.eyebrow}</span>
          <h2 className="lm-h2" data-split><Em text={V.title} /></h2>
        </div>
        <div className="lm-cols" id="lm-cols">
          {[0, 1, 2].map((col) => (
            <div key={col} className="lm-col"><div className="lm-col-track">
              {[0, 1, 2].map((r) => card(col + "-" + r, r === col))}
              {[0, 1, 2].map((r) => card("d" + col + "-" + r, r === col, true))}
            </div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function LumenHome({ lang }) {
  const c = localize(await getContent(), lang);
  const L = lumenCopy(c.lang);
  return (
    <LumenShell c={c} altPath="/">
      <Hero c={c} L={L} />
      <WorkMarquee c={c} />
      <Statement c={c} L={L} />
      <Morph L={L} />
      <Bento L={L} />
      <Console L={L} />
      <Stats L={L} />
      <Steps c={c} L={L} />
      <LumenPricing c={c} />
      <LumenFaq c={c} />
      <LumenCta c={c} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(c)).replace(/</g, "\\u003c") }} />
    </LumenShell>
  );
}
