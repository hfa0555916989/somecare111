"use client";
/*
 * Scroll choreography and mini-UIs, ported from Lumen's js/main.js to React + npm GSAP/Lenis.
 * Lumen (c) 2026 MiddleSugar7000 / Vantle (https://vantle.studio), MIT License: app/lumen/vendor/LICENSE.
 * prefers-reduced-motion: no Lenis, no scroll animation, static values and a single static 3D frame.
 */
import { useEffect } from "react";

export default function LumenMotion({ scene = true, dir = "rtl" }) {
  useEffect(() => {
    const root = document.querySelector(".lm");
    if (!root) return undefined;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const rtl = dir === "rtl";
    const $ = (s, r = root) => r.querySelector(s);
    const $$ = (s, r = root) => [...r.querySelectorAll(s)];
    const timers = [];
    const cleanups = [];
    const on = (el, ev, fn, opt) => { if (!el) return; el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); };
    let disposed = false;
    let lenis = null, ctx = null, sceneApi = null;
    root.classList.add("js");
    const S = { hero: 0, morph: 0, morphIn: 0, cta: 0, page: 0 };

    /* ---------- Nav: tint on scroll, hide on fast down-scroll ---------- */
    const nav = $("#lm-nav");
    let lastY = 0;
    const onScroll = () => {
      const y = scrollY;
      nav?.classList.toggle("scrolled", y > 40);
      nav?.classList.toggle("hide", y > 600 && y > lastY + 4 && !$(".lm-menu[open]"));
      if (y < lastY - 4) nav?.classList.remove("hide");
      lastY = y;
      const max = document.documentElement.scrollHeight - innerHeight;
      S.page = max > 0 ? y / max : 0;
    };
    on(window, "scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Mini UI: typed code (bento) ---------- */
    const codeEl = $("#lm-codeType");
    const codeLines = [
      '<span class="lm-c">&lt;!-- index.html --&gt;</span>',
      '<span class="lm-k">&lt;html</span> <span class="lm-s">dir="rtl"</span><span class="lm-k">&gt;</span>',
      '  <span class="lm-k">&lt;header</span> <span class="lm-s">class="brand"</span><span class="lm-k">&gt;</span>',
      '  <span class="lm-k">&lt;section</span> <span class="lm-s">id="services"</span><span class="lm-k">&gt;</span>',
      '',
      '<span class="lm-g">✓</span> responsive · seo · https',
      '<span class="lm-k">→</span> lighthouse: fast',
    ];
    function colorize(html, n) {
      let out = "", count = 0, i = 0;
      while (i < html.length && count < n) {
        if (html[i] === "<") { const j = html.indexOf(">", i); out += html.slice(i, j + 1); i = j + 1; continue; }
        if (html[i] === "&") { const j = html.indexOf(";", i); out += html.slice(i, j + 1); i = j + 1; count++; continue; }
        out += html[i]; i++; count++;
      }
      const opens = (out.match(/<span/g) || []).length, closes = (out.match(/<\/span>/g) || []).length;
      return out + "</span>".repeat(Math.max(0, opens - closes));
    }
    const wait = (ms) => new Promise((r) => { const t = setTimeout(r, ms); timers.push(() => clearTimeout(t)); });
    const typeCode = async () => {
      while (!disposed) {
        codeEl.innerHTML = "";
        for (const line of codeLines) {
          if (disposed) return;
          const row = document.createElement("div");
          codeEl.appendChild(row);
          if (line.startsWith('<span class="lm-g">') || line.startsWith('<span class="lm-k">→')) { await wait(520); row.innerHTML = line; continue; }
          const tmp = document.createElement("div"); tmp.innerHTML = line;
          const text = tmp.textContent;
          for (let i = 0; i <= text.length; i++) { row.innerHTML = colorize(line, i) + '<span class="lm-caret"></span>'; await wait(26 + Math.random() * 30); if (disposed) return; }
          row.innerHTML = line;
        }
        if (codeEl.lastChild) codeEl.lastChild.innerHTML += ' <span class="lm-caret"></span>';
        await wait(4200);
      }
    };
    if (codeEl) {
      if (reduce) codeEl.innerHTML = codeLines.map((l) => "<div>" + l + "</div>").join("");
      else { const io = new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { typeCode(); o.disconnect(); } }); io.observe(codeEl); cleanups.push(() => io.disconnect()); }
    }

    /* ---------- Mini UI: bars ---------- */
    const bars = $("#lm-bars");
    if (bars && !bars.childElementCount) for (let i = 0; i < 22; i++) {
      const b = document.createElement("i");
      const h = 30 + Math.sin(i * 0.45) * 22 + i * 2.2 + ((i * 37) % 12);
      b.style.setProperty("--h", Math.min(100, h) + "%");
      b.style.setProperty("--d", (i * 0.08).toFixed(2) + "s");
      if (i > 15) b.className = "lm-hot";
      bars.appendChild(b);
    }

    /* ---------- Mini UI: the English-version toggle flips ---------- */
    const flip = $$("#lm-toggles .lm-sw[data-flip]");
    if (!reduce && flip.length) { const id = setInterval(() => flip.forEach((s) => s.classList.toggle("on")), 1800); timers.push(() => clearInterval(id)); }

    /* ---------- Pricing toggle: Arabic only / Arabic + English ---------- */
    const tg = $("#lm-billing");
    let placeKnob = () => {};
    if (tg) {
      const knob = $(".lm-knob", tg), btns = $$("button", tg), price = $("[data-m]"), plan = $("[data-plan]");
      placeKnob = (b) => { if (!b) return; knob.style.width = b.offsetWidth + "px"; knob.style.transform = "translateX(" + (b.offsetLeft - 4) + "px)"; };
      const o = { v: +(price?.textContent || "0").replace(/\D/g, "") };
      btns.forEach((b) => on(b, "click", () => {
        const k = +b.dataset.period;
        btns.forEach((x) => { x.classList.toggle("act", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        placeKnob(b);
        $$("[data-show]", plan).forEach((el) => { el.hidden = +el.dataset.show !== k; });
        $$("[data-level]", plan).forEach((el) => { el.hidden = +el.dataset.level > k; });
        const to = +(k === 0 ? price.dataset.m : price.dataset.y);
        const g = window.__lmGsap;
        if (g && !reduce) g.to(o, { v: to, duration: 0.7, ease: "power3.out", onUpdate: () => { price.textContent = Math.round(o.v).toLocaleString("en-US"); } });
        else { o.v = to; price.textContent = to.toLocaleString("en-US"); }
        window.__lmST && setTimeout(() => window.__lmST.refresh(), 50);
      }));
      const place = () => placeKnob($(".act", tg));
      (document.fonts?.ready || Promise.resolve()).then(place);
      on(window, "resize", place);
    }

    /* ---------- FAQ (single open) ---------- */
    $$(".lm-qa button").forEach((b) => on(b, "click", () => {
      const qa = b.parentElement, open = !qa.classList.contains("open");
      $$(".lm-qa").forEach((q) => { q.classList.remove("open"); $("button", q).setAttribute("aria-expanded", "false"); });
      if (open) { qa.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
      setTimeout(() => window.__lmST && window.__lmST.refresh(), 600);
    }));

    /* ---------- Cursor spotlight on cells ---------- */
    $$(".lm-spot").forEach((c) => on(c, "pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px");
    }));

    /* ---------- One-shot "in view" classes (ring, meter, terminal) ---------- */
    const inIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); inIO.unobserve(e.target); } }), { threshold: 0.35 });
    $$(".lm-cell, .lm-term").forEach((el) => inIO.observe(el));
    $$(".lm-term .lm-ln").forEach((l, i) => { l.style.transitionDelay = (0.3 + (i % 6) * 0.45) + "s"; });
    cleanups.push(() => inIO.disconnect());

    /* ---------- Mobile menu: close on link click ---------- */
    $$(".lm-menu-panel a").forEach((a) => on(a, "click", () => $(".lm-menu")?.removeAttribute("open")));

    /* ---------- Morph stages ---------- */
    const stages = $$(".lm-stage"), huds = $$(".lm-hud .lm-tag"), railNum = $("#lm-railNum"), railBar = $("#lm-railBar");
    let curStage = -1;
    const showStage = (i, gsap) => {
      if (i === curStage || !stages.length) return;
      const prev = curStage; curStage = i;
      if (railNum) railNum.textContent = String(i + 1).padStart(2, "0");
      stages.forEach((s, k) => {
        if (k === i) {
          s.classList.add("on");
          if (gsap) gsap.fromTo(s.children, { y: 34, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "expo.out", stagger: 0.06, overwrite: true });
        } else if (k === prev && gsap) {
          gsap.to(s.children, { y: -24, opacity: 0, filter: "blur(6px)", duration: 0.35, ease: "power2.in", stagger: 0.02, overwrite: true, onComplete: () => s.classList.remove("on") });
        } else s.classList.remove("on");
      });
      huds.forEach((h) => {
        const v = +h.dataset.hud === i;
        if (gsap) gsap.to(h, { opacity: v ? 1 : 0, y: v ? 0 : 10, scale: v ? 1 : 0.96, duration: v ? 0.7 : 0.3, delay: v ? 0.35 + Math.random() * 0.3 : 0, ease: "power3.out", overwrite: true });
        else h.style.opacity = v ? 1 : 0;
      });
    };

    /* ---------- 3D scene: lazy-loaded after the page is idle ---------- */
    const glSections = new Set();
    const startScene = () => {
      if (!scene || disposed) return;
      const canvas = $("#lm-gl");
      if (!canvas) return;
      import("./scene").then(({ createScene }) => {
        if (disposed) return;
        sceneApi = createScene(canvas, { S, reduce, rtl, root });
        sceneApi.setActive(glSections.size > 0 || !("IntersectionObserver" in window));
      }).catch(() => {});
    };
    if (scene) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => (en.isIntersecting ? glSections.add(en.target) : glSections.delete(en.target)));
        sceneApi && sceneApi.setActive(glSections.size > 0);
      }, { rootMargin: "10% 0px" });
      $$("[data-gl]").forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
      const kick = () => idle(startScene, { timeout: 2500 });
      if (document.readyState === "complete") kick(); else on(window, "load", kick, { once: true });
    }

    if (reduce) {
      $$("[data-hero-fade]").forEach((e) => { e.style.opacity = 1; });
      showStage(0, null);
    } else {
      /* =================== MOTION =================== */
      Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"), import("lenis")]).then(([g, st, sp, ln]) => {
        if (disposed) return;
        const gsap = g.gsap || g.default, ScrollTrigger = st.ScrollTrigger || st.default, SplitText = sp.SplitText || sp.default, Lenis = ln.default;
        gsap.registerPlugin(ScrollTrigger, SplitText);
        window.__lmGsap = gsap; window.__lmST = ScrollTrigger;
        lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t) => lenis && lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => gsap.ticker.remove(tick));
        // smooth anchor jumps
        $$('a[href^="#"]').forEach((a) => on(a, "click", (e) => {
          const id = a.getAttribute("href"); if (id.length < 2) return;
          const el = document.querySelector(id); if (!el) return;
          e.preventDefault();
          lenis.scrollTo(el, { offset: id === "#top" ? 0 : -20, duration: 1.6 });
        }));

        const init = () => {
          if (disposed) return;
          ctx = gsap.context(() => {
            const h1 = $(".lm-hero h1");
            if (h1) SplitText.create(h1, { type: "words,lines", mask: "lines", autoSplit: true, onSplit(self) { return gsap.from(self.words, { yPercent: 115, rotate: rtl ? -4 : 4, opacity: 0, duration: 1.25, ease: "expo.out", stagger: 0.075, delay: 0.25 }); } });
            if ($("[data-hero-fade]")) gsap.fromTo("[data-hero-fade]", { y: 26, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out", stagger: 0.09, delay: 0.55, clearProps: "filter" });
            gsap.from(".lm-nav", { y: -30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2 });
            if ($(".lm-hero")) {
              gsap.to(".lm-hero-copy", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { trigger: ".lm-hero", start: "top top", end: "bottom 15%", scrub: true } });
              gsap.to(".lm-telemetry", { y: -40, opacity: 0, ease: "none", scrollTrigger: { trigger: ".lm-hero", start: "55% top", end: "bottom top", scrub: true } });
              ScrollTrigger.create({ trigger: ".lm-hero", start: "top top", endTrigger: $(".lm-statement") ? ".lm-statement" : ".lm-hero", end: "bottom 70%", scrub: true, onUpdate: (s) => { S.hero = s.progress; } });
            }
            if ($(".lm-morph")) {
              ScrollTrigger.create({ trigger: ".lm-morph", start: "top bottom", end: "top top", onUpdate: (s) => { S.morphIn = s.progress; } });
              const map = (p) => (p < 0.14 ? 0 : p < 0.42 ? (p - 0.14) / 0.28 : p < 0.58 ? 1 : p < 0.86 ? 1 + (p - 0.58) / 0.28 : 2);
              ScrollTrigger.create({ trigger: ".lm-morph", start: "top top", end: () => "+=" + innerHeight * 3.2, pin: true, scrub: true,
                onUpdate: (s) => { const m = map(s.progress); S.morph = m; if (railBar) railBar.style.transform = "scaleX(" + s.progress + ")"; showStage(m < 0.5 ? 0 : m < 1.5 ? 1 : 2, gsap); } });
              showStage(0, gsap);
            }
            if ($(".lm-cta")) ScrollTrigger.create({ trigger: ".lm-cta", start: "top bottom", end: "top 15%", onUpdate: (s) => { S.cta = s.progress; } });
            if ($(".lm-fill-text")) SplitText.create(".lm-fill-text", { type: "lines", linesClass: "lm-line", autoSplit: true, onSplit(self) {
              return self.lines.map((l) => gsap.to(l, { backgroundPosition: rtl ? "100% 0" : "0% 0", ease: "none", scrollTrigger: { trigger: l, start: "top 82%", end: "bottom 42%", scrub: true } }));
            } });
            if ($(".lm-statement-foot")) gsap.from(".lm-statement-foot", { opacity: 0, y: 20, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".lm-statement-foot", start: "top 90%" } });
            $$("[data-split]").forEach((el) => SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true, onSplit(self) {
              return gsap.from(self.lines, { yPercent: 105, duration: 1.15, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 86%" } });
            } }));
            $$("[data-reveal-one]").forEach((el) => gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: "power3.out", delay: 0.15, scrollTrigger: { trigger: el, start: "top 88%" } }));
            $$("[data-reveal]").forEach((gr) => gsap.fromTo(gr.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: { trigger: gr, start: "top 84%" } }));
            if ($(".lm-logos")) gsap.from(".lm-logos", { opacity: 0, y: 20, duration: 1.2, ease: "power3.out", delay: 1.2 });
            $$("[data-count]").forEach((el) => {
              const end = +el.dataset.count, o = { v: 0 };
              gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString("en-US"); } });
            });
            const spend = $("#lm-spend");
            if (spend) { const so = { v: 0 }, to = +spend.dataset.to; gsap.to(so, { v: to, duration: 2.4, ease: "power3.out", scrollTrigger: { trigger: spend, start: "top 90%" }, onUpdate: () => { spend.textContent = Math.round(so.v).toLocaleString("en-US"); } }); }
            if ($("#lm-mock")) {
              gsap.fromTo("#lm-mock", { rotateX: 32, scale: 0.86, y: 60 }, { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: ".lm-mock-stage", start: "top 95%", end: "top 25%", scrub: 0.6 } });
              gsap.from(".lm-float", { opacity: 0, scale: 0.9, duration: 1, ease: "power3.out", stagger: 0.2, scrollTrigger: { trigger: ".lm-mock-stage", start: "top 45%" } });
            }
            $$("[data-speed]").forEach((el) => gsap.to(el, { y: () => -80 * +el.dataset.speed, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } }));
            const cards = $$(".lm-stack-card");
            cards.forEach((card, i) => { if (i === cards.length - 1) return; gsap.to(card, { scale: 0.93, filter: "brightness(0.5)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 120px", scrub: true } }); });
            cards.forEach((card) => { const v = card.querySelector(".lm-visual"); if (v) gsap.from(v, { clipPath: "inset(12% 12% 12% 12% round 20px)", opacity: 0.2, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 75%" } }); });
            if ($(".lm-cta h2")) gsap.fromTo(".lm-cta h2", { scale: 0.92 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".lm-cta", start: "top bottom", end: "top 20%", scrub: true } });
            if ($(".lm-wordmark")) gsap.from(".lm-wordmark", { yPercent: 40, opacity: 0, ease: "none", scrollTrigger: { trigger: ".lm-footer", start: "top bottom", end: "bottom bottom", scrub: true } });
            if (fine) $$(".lm-magnetic").forEach((el) => {
              on(el, "mousemove", (e) => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4, ease: "power3.out" }); });
              on(el, "mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "power3.out" }));
            });
          }, root);
          on(window, "load", () => ScrollTrigger.refresh());
          setTimeout(() => !disposed && ScrollTrigger.refresh(), 1200);
        };
        (document.fonts?.ready || Promise.resolve()).then(init);
      });
    }

    return () => {
      disposed = true;
      timers.forEach((f) => f());
      cleanups.forEach((f) => f());
      ctx && ctx.revert();
      lenis && lenis.destroy();
      sceneApi && sceneApi.dispose();
      root.classList.remove("js");
    };
  }, [scene, dir]);
  return null;
}
