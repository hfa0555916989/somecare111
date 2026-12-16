/*
 * The 3D scene: a procedural laptop floating in a dark space full of drifting lines of code.
 * Replaces Lumen's chrome sphere; structure (one persistent WebGL scene choreographed by scroll,
 * render paused offscreen, adaptive pixel ratio) follows Lumen's js/scene.js,
 * (c) 2026 MiddleSugar7000 / Vantle, MIT License: app/lumen/vendor/LICENSE.
 * Only code appears in the scene: no words, websites or screenshots.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const GOLD = "#d4a84b";
const BG = new THREE.Color("#07080b");

// Code snippets used for the screen and the floating lines (code only)
const CODE = [
  ["k", "<section"], ["s", ' class="hero"'], ["k", ">"], null,
  ["k", "  <h1"], ["s", ' dir="rtl"'], ["k", ">"], ["t", "{title}"], ["k", "</h1>"], null,
  ["c", "  /* brand tokens */"], null,
  ["p", "  :root"], ["t", " { "], ["v", "--brand"], ["t", ": "], ["s", "#d4a84b"], ["t", "; }"], null,
  ["k", "const"], ["t", " site = "], ["f", "build"], ["t", "({ rtl: "], ["v", "true"], ["t", " });"], null,
  ["k", "export default function"], ["f", " Page"], ["t", "() {"], null,
  ["k", "  return"], ["t", " <"], ["f", "Layout"], ["t", " seo={meta}>"], null,
  ["t", "    <"], ["f", "Hero"], ["t", " /> <"], ["f", "Services"], ["t", " />"], null,
  ["t", "    <"], ["f", "Contact"], ["t", " whatsapp />"], null,
  ["t", "  </"], ["f", "Layout"], ["t", ">;"], null, ["t", "}"], null,
  ["k", "@media"], ["t", " (max-width: 760px) {"], null,
  ["p", "  .grid"], ["t", " { "], ["v", "grid-template-columns"], ["t", ": 1fr; }"], null, ["t", "}"], null,
  ["k", "await"], ["f", " deploy"], ["t", "({ https: "], ["v", "true"], ["t", " });"], null,
  ["c", "// ✓ responsive  ✓ seo  ✓ fast"], null,
];
const COLORS = { k: "#f3d98b", s: "#9fd3a8", t: "#c9cfdb", c: "#5d6577", p: "#e2b75a", v: "#8fb8ff", f: "#ffd27a" };
const LINES = (() => { const out = []; let cur = []; CODE.forEach((tk) => { if (tk === null) { out.push(cur); cur = []; } else cur.push(tk); }); return out; })();

function makeScreen(mobile) {
  const W = mobile ? 512 : 1024, H = mobile ? 320 : 640;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const fs = Math.round(H / 22), lh = Math.round(fs * 1.55), padX = Math.round(W * 0.05);
  let shown = 0, offset = 0;
  const total = LINES.reduce((n, l) => n + l.reduce((m, t) => m + t[1].length, 0) + 1, 0);
  function draw() {
    g.fillStyle = "#0a0d14"; g.fillRect(0, 0, W, H);
    // gutter
    g.fillStyle = "#0e121b"; g.fillRect(0, 0, padX * 0.8, H);
    g.font = fs + "px ui-monospace, 'Geist Mono', Menlo, monospace";
    g.textBaseline = "top";
    const maxRows = Math.floor((H - lh) / lh);
    let budget = shown, row = 0;
    const startLine = Math.max(0, offset);
    for (let li = startLine; li < LINES.length + startLine && row < maxRows; li++) {
      const line = LINES[li % LINES.length];
      let x = padX; const y = lh * 0.7 + row * lh;
      g.fillStyle = "#3a4152"; g.fillText(String((li % LINES.length) + 1).padStart(2, " "), padX * 0.12, y);
      for (const [k, s] of line) {
        if (budget <= 0) break;
        const part = s.slice(0, budget); budget -= part.length;
        g.fillStyle = COLORS[k]; g.fillText(part, x, y); x += g.measureText(part).width;
      }
      if (budget <= 0) { g.fillStyle = GOLD; g.fillRect(x + 2, y, fs * 0.5, fs); break; }
      budget -= 1; row++;
    }
    tex.needsUpdate = true;
  }
  draw();
  return {
    tex,
    step(full) {
      if (full) { shown = total; draw(); return; }
      shown += 3;
      if (shown > total + 40) { shown = 0; offset = (offset + 3) % LINES.length; }
      draw();
    },
  };
}

// Atlas of single code lines for the floating code field
function makeAtlas(mobile) {
  const rows = LINES.filter((l) => l.length);
  const W = mobile ? 512 : 1024, RH = mobile ? 24 : 40, H = THREE.MathUtils.ceilPowerOfTwo(rows.length * RH);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  g.font = Math.round(RH * 0.62) + "px ui-monospace, 'Geist Mono', Menlo, monospace";
  g.textBaseline = "middle";
  const widths = [];
  rows.forEach((line, i) => {
    let x = 4; const y = i * RH + RH / 2;
    for (const [k, s] of line) { const txt = s.trimStart() === s ? s : s; g.fillStyle = COLORS[k]; g.fillText(txt, x, y); x += g.measureText(txt).width; }
    widths.push(Math.min(1, (x + 4) / W));
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, rows: rows.length, RH, H, W, widths };
}

export function createScene(canvas, { S, reduce, rtl, root }) {
  const isMobile = () => innerWidth < 900;
  const mobile = isMobile();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: "high-performance", stencil: false, alpha: false });
  const MAX_PIXELS = mobile ? 1.0e6 : 2.1e6;
  let quality = 1;
  const targetDpr = () => {
    const budget = Math.sqrt(MAX_PIXELS / (innerWidth * innerHeight));
    return Math.max(0.5, Math.min(devicePixelRatio, mobile ? 1.5 : 1.25, budget) * quality);
  };
  renderer.setClearColor(BG, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = BG;
  scene.fog = new THREE.Fog(BG, 9, 26);
  const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 60);
  camera.position.set(0, 0, 11);

  // Soft studio environment for the aluminium (same idea as Lumen's buildEnv)
  {
    const env = new THREE.Scene();
    env.background = new THREE.Color("#050507");
    const box = (w, h, color, k, pos) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
      m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m);
    };
    box(10, 3, "#ffffff", 2.6, [0, 8, 2]);
    box(2, 12, GOLD, 3.2, [-9, 0, -2]);
    box(1.2, 10, "#f3d98b", 1.8, [8, -1, -4]);
    box(6, 6, "#c8d2e8", 0.25, [6, 2, 8]);
    box(14, 1, "#ffffff", 1.1, [0, -7, 3]);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(env, 0.035).texture;
    pmrem.dispose();
  }
  scene.add(new THREE.AmbientLight(0xffffff, 0.15));
  const key = new THREE.DirectionalLight(0xfff1d6, 1.6); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd4a84b, 1.2); rim.position.set(-4, 2, -5); scene.add(rim);

  /* ---------- Laptop (procedural, low poly) ---------- */
  const world = new THREE.Group(); scene.add(world);
  const laptop = new THREE.Group(); world.add(laptop);
  const alu = new THREE.MeshStandardMaterial({ color: "#6a707c", metalness: 0.8, roughness: 0.34 });
  const dark = new THREE.MeshStandardMaterial({ color: "#0c0e13", metalness: 0.4, roughness: 0.6 });
  const W = 3.4, D = 2.3, T = 0.12;
  const seg = mobile ? 2 : 3;
  const base = new THREE.Mesh(new RoundedBoxGeometry(W, T, D, seg, 0.06), alu);
  laptop.add(base);
  // keyboard: one instanced mesh
  const cols = 13, rowsK = 5, kw = (W * 0.84) / cols, kd = (D * 0.42) / rowsK;
  const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(kw * 0.82, 0.02, kd * 0.78), dark, cols * rowsK);
  const m4 = new THREE.Matrix4(); let ki = 0;
  for (let r = 0; r < rowsK; r++) for (let c = 0; c < cols; c++) {
    m4.makeTranslation(-W * 0.42 + kw * (c + 0.5), T / 2 + 0.008, -D * 0.4 + kd * (r + 0.5));
    keys.setMatrixAt(ki++, m4);
  }
  laptop.add(keys);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(W * 0.3, 0.006, D * 0.26), new THREE.MeshStandardMaterial({ color: "#23272f", metalness: 0.7, roughness: 0.4 }));
  pad.position.set(0, T / 2 + 0.003, D * 0.28); laptop.add(pad);
  // lid: pivots on the back edge of the base
  const hinge = new THREE.Group(); hinge.position.set(0, T / 2, -D / 2 + 0.02); laptop.add(hinge);
  const lid = new THREE.Group(); hinge.add(lid);
  const LH = D * 0.98;
  const shell = new THREE.Mesh(new RoundedBoxGeometry(W, LH, 0.07, seg, 0.04), alu);
  shell.position.set(0, LH / 2, -0.035); lid.add(shell);
  const bezel = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.97, LH * 0.95), new THREE.MeshBasicMaterial({ color: "#050608" }));
  bezel.position.set(0, LH / 2, 0.0015); lid.add(bezel);
  const screen = makeScreen(mobile);
  const screenMat = new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.92, LH * 0.86), screenMat);
  scr.position.set(0, LH / 2 + 0.01, 0.003); lid.add(scr);
  // soft glow under the screen
  const glowCv = document.createElement("canvas"); glowCv.width = glowCv.height = 128;
  { const gg = glowCv.getContext("2d"); const gr = gg.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(212,168,75,0.55)"); gr.addColorStop(1, "rgba(212,168,75,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 128, 128); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.9, LH * 1.9), new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(glowCv), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  glow.position.set(0, LH / 2, -0.2); lid.add(glow);
  laptop.position.y = -0.55;

  /* ---------- Floating code lines (one draw call) ---------- */
  const atlas = makeAtlas(mobile);
  const N = mobile ? 36 : 90;
  const geo = new THREE.BufferGeometry();
  const pos = [], uv = [], center = [], meta = [], idx = [];
  for (let i = 0; i < N; i++) {
    const row = i % atlas.rows, wFrac = atlas.widths[row];
    const len = 2.4 * wFrac * (0.7 + Math.random() * 0.6) + 0.4, h = len * (atlas.RH / (atlas.W * wFrac));
    const cx = (Math.random() - 0.5) * 20, cy = (Math.random() - 0.5) * 12, cz = -Math.random() * 22;
    const v0 = 1 - (row * atlas.RH) / atlas.H, v1 = 1 - ((row + 1) * atlas.RH) / atlas.H;
    const b = i * 4;
    [[-len / 2, -h / 2, 0, v1], [len / 2, -h / 2, wFrac, v1], [len / 2, h / 2, wFrac, v0], [-len / 2, h / 2, 0, v0]].forEach(([x, y, u, v]) => {
      pos.push(x, y, 0); uv.push(u, v); center.push(cx, cy, cz); meta.push(0.25 + Math.random() * 0.6, Math.random() * 6.28);
    });
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute("aCenter", new THREE.Float32BufferAttribute(center, 3));
  geo.setAttribute("aMeta", new THREE.Float32BufferAttribute(meta, 2));
  geo.setIndex(idx);
  const codeU = { uTime: { value: 0 }, uMap: { value: atlas.tex }, uAlpha: { value: 0 }, uSwirl: { value: 0 } };
  const codeMat = new THREE.ShaderMaterial({
    uniforms: codeU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: "attribute vec3 aCenter; attribute vec2 aMeta; uniform float uTime; uniform float uSwirl; varying vec2 vUv; varying float vFade;" +
      "void main(){ vUv = uv; vec3 c = aCenter; float z = mod(c.z + uTime * aMeta.x * 0.8 + 22.0, 22.0) - 18.0;" +
      "c.z = z; c.y += sin(uTime * 0.3 + aMeta.y) * 0.25; float a = uSwirl * 0.15 * (z + 18.0) / 22.0; c.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * c.xy;" +
      "vFade = smoothstep(-18.0, -12.0, z) * (1.0 - smoothstep(1.5, 4.0, z));" +
      "gl_Position = projectionMatrix * viewMatrix * vec4(c + position, 1.0); }",
    fragmentShader: "uniform sampler2D uMap; uniform float uAlpha; varying vec2 vUv; varying float vFade; void main(){ vec4 t = texture2D(uMap, vUv); gl_FragColor = vec4(t.rgb, t.a * vFade * uAlpha * 0.55); }",
  });
  const codeField = new THREE.Mesh(geo, codeMat);
  codeField.frustumCulled = false;
  scene.add(codeField);

  /* ---------- Code particles (glyph dust) ---------- */
  const PN = mobile ? 500 : 1400;
  const pg = new THREE.BufferGeometry();
  const pp = new Float32Array(PN * 3), ps = new Float32Array(PN);
  for (let i = 0; i < PN; i++) { pp[i * 3] = (Math.random() - 0.5) * 24; pp[i * 3 + 1] = (Math.random() - 0.5) * 14; pp[i * 3 + 2] = -Math.random() * 22; ps[i] = Math.random(); }
  pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
  pg.setAttribute("aSeed", new THREE.BufferAttribute(ps, 1));
  const pU = { uTime: { value: 0 }, uPx: { value: 1 }, uAlpha: { value: 0 } };
  const pMat = new THREE.ShaderMaterial({
    uniforms: pU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: "attribute float aSeed; uniform float uTime; uniform float uPx; varying float vA; varying float vS;" +
      "void main(){ vec3 p = position; p.z = mod(p.z + uTime * (0.3 + aSeed * 0.5) + 22.0, 22.0) - 18.0; vec4 mv = modelViewMatrix * vec4(p, 1.0);" +
      "gl_PointSize = (2.0 + aSeed * 3.0) * uPx * (8.0 / -mv.z); vA = smoothstep(-18.0, -10.0, p.z) * (1.0 - smoothstep(1.0, 4.0, p.z)); vS = aSeed; gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform float uAlpha; varying float vA; varying float vS; void main(){ vec2 q = gl_PointCoord - 0.5; float bar = step(abs(q.y), 0.12) * step(abs(q.x), 0.45);" +
      "vec3 col = mix(vec3(0.83,0.66,0.29), vec3(0.75,0.8,0.9), step(0.6, vS)); gl_FragColor = vec4(col, bar * vA * uAlpha * 0.7); }",
  });
  const points = new THREE.Points(pg, pMat);
  points.frustumCulled = false;
  scene.add(points);

  /* ---------- Choreography ---------- */
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; };
  addEventListener("pointermove", onMove, { passive: true });
  let active = true, raf = 0, disposed = false, visible = !document.hidden;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const side = rtl ? -1 : 1;

  function resize() {
    renderer.setPixelRatio(targetDpr());
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = innerWidth / innerHeight < 0.8 ? 46 : 32;
    camera.updateProjectionMatrix();
    pU.uPx.value = renderer.getPixelRatio();
    if (reduce) renderOnce();
  }
  addEventListener("resize", resize);

  const cur = { x: 0, y: 0, s: 1, rot: 0, lid: 1.85, intro: reduce ? 1 : 0 };
  const clock = new THREE.Clock();
  let t = 0, codeTimer = 0;

  function pose(dt, snap) {
    const mob = isMobile();
    const h = ease(clamp01(S.hero)), mi = ease(clamp01(S.morphIn)), c = ease(clamp01(S.cta));
    let tx = mob ? 0 : 2.3 * side, ty = mob ? 1.7 : 0.1, ts = mob ? 0.62 : 0.92;
    tx = lerp(tx, mob ? 0 : 3.2 * side, h); ty = lerp(ty, mob ? 2.5 : -0.3, h); ts = lerp(ts, mob ? 0.45 : 0.62, h);
    tx = lerp(tx, mob ? 0 : 2.35 * side, mi); ty = lerp(ty, mob ? 1.7 : 0.05, mi); ts = lerp(ts, mob ? 0.5 : 0.9, mi);
    tx = lerp(tx, 0, c); ty = lerp(ty, mob ? -2.6 : -2.7, c); ts = lerp(ts, mob ? 0.8 : 1.1, c);
    ts *= lerp(0.6, 1, ease(cur.intro));
    // rotation follows scroll; the lid opens and closes at a medium-slow pace in sync with it
    const turn = S.page * Math.PI * 4 + S.morph * 0.6;          // two full turns across the page
    const lidTarget = 0.12 + 1.73 * (0.5 + 0.5 * Math.cos(turn)); // open at 0°/360°, nearly shut at 180°
    const k = snap ? 1 : 0.06;
    cur.x = lerp(cur.x, tx, k); cur.y = lerp(cur.y, ty, k); cur.s = lerp(cur.s, ts, k);
    cur.rot = lerp(cur.rot, turn, snap ? 1 : 0.05);
    cur.lid = lerp(cur.lid, lidTarget, snap ? 1 : 0.035);
    world.position.set(cur.x, cur.y, 0);
    world.scale.setScalar(cur.s);
    laptop.rotation.y = cur.rot - 0.45 * side + mouse.sx * 0.25;
    laptop.rotation.x = 0.32 + mouse.sy * 0.12 + Math.sin(t * 0.5) * 0.03;
    laptop.rotation.z = Math.sin(t * 0.35) * 0.025;
    laptop.position.y = -0.55 + Math.sin(t * 0.8) * 0.06;
    // cur.lid is the opening angle between base and lid (rad): ~1.85 open, ~0.12 nearly shut
    lid.rotation.x = Math.PI / 2 - cur.lid;
    codeU.uTime.value = t; pU.uTime.value = t;
    codeU.uSwirl.value = h * 1.5;
    const a = ease(clamp01(cur.intro));
    codeU.uAlpha.value = a; pU.uAlpha.value = a;
    camera.position.x = mouse.sx * 0.25; camera.position.y = -mouse.sy * 0.18; camera.lookAt(0, 0, 0);
  }

  function renderOnce() {
    t = 4.0; S.page = 0;
    screen.step(true);
    pose(0, true);
    renderer.render(scene, camera);
  }

  let acc = 0, frames = 0, settle = 0;
  function adapt(dt) {
    if (settle > 0) { settle -= dt; return; }
    acc += dt; frames++;
    if (acc < 1.5) return;
    const avg = acc / frames; acc = 0; frames = 0;
    if (avg > 1 / 50 && quality > 0.6) { quality = Math.max(0.6, quality * 0.8); resize(); settle = 0.6; }
  }

  function frame() {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!active || !visible) return;
    t += dt;
    if (cur.intro < 1) cur.intro = Math.min(1, cur.intro + dt / 1.8);
    mouse.sx = lerp(mouse.sx, mouse.x, 0.05); mouse.sy = lerp(mouse.sy, mouse.y, 0.05);
    codeTimer += dt;
    if (codeTimer > 0.07) { codeTimer = 0; screen.step(false); }
    pose(dt, false);
    renderer.render(scene, camera);
    adapt(dt);
  }
  const onVis = () => { visible = !document.hidden; };
  document.addEventListener("visibilitychange", onVis);

  resize();
  if (reduce) renderOnce(); else frame();
  root.classList.add("gl-ready");

  return {
    setActive(v) { active = v; },
    dispose() {
      disposed = true; cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove); removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => { o.geometry && o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => { m.map && m.map.dispose(); m.dispose(); }); });
      atlas.tex.dispose(); renderer.dispose();
    },
  };
}
