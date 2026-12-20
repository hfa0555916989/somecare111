"use client";
import { useEffect, useRef, useState } from "react";
import { uploadPresigned } from "@vercel/blob/client";
import { uniqueName } from "./upload";
import { defaultContent, BRAND_THEME, BRAND_ASSETS, FONTS, LATIN_FONTS, isFont, fontsHref, SITE_URL, SIZE_FIELDS, RATIOS, RATIO_FIELDS, DEFAULT_SIZES, sizeVars, docTotals, validIban, siteUrl, latinDigits, normalizeIban } from "@/lib/defaults";
import { sourceLabel, fromGoogleAds } from "@/lib/attribution";
import { packageOptions, quoteFromPackage, supportPoints, maintenanceTier, paymentPlan, withPaymentTerm } from "@/lib/quote-defaults";
import { buildPackageDoc } from "@/lib/package-docs";
import { ICONS, SOCIALS, Icon } from "../Icons";
import { BrandLogo, BrandText, FooterBrand } from "../SiteChrome";
import { AIcon } from "./AdminIcons";
import Accounting from "./Accounting";
import Archive from "./Archive";
import Projects from "./Projects";
import Assistant from "./Assistant";
import Ideas from "./Ideas";
import Guide from "./Guide";
import Stores from "./Stores";
import Subscriptions from "./Subscriptions";
import Discounts from "./Discounts";
import QuickIssue, { convertQuote } from "./QuickIssue";
import { DOC_TEMPLATES } from "@/lib/doc-templates";
import { CATEGORIES, INTRO_ADDONS, LOCAL_HOSTING_ADDON, addonSection, SERVICE_PACKAGES, formatPrice, isAnnualPlan, isYearly, localHostingSection, packageBySlug, packageForDoc, packagePath, packageTitle } from "@/lib/service-packages";
import { packageDocPartsForOffer, packageSellPrice } from "@/lib/package-offers";

// مسودة التعديلات على هذا الجهاز (تُحفظ تلقائياً حتى لا تضيع قبل الضغط على «حفظ التغييرات»)
const DRAFT_KEY = "admin-draft";
const readDraft = () => {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
  } catch {
    return null;
  }
};
const writeDraft = (v) => {
  try {
    if (v) localStorage.setItem(DRAFT_KEY, JSON.stringify(v));
    else localStorage.removeItem(DRAFT_KEY);
  } catch {}
};

/* ---------- helpers ---------- */
const setIn = (obj, path, val) => {
  const c = structuredClone(obj);
  let o = c;
  for (let i = 0; i < path.length - 1; i++) o = o[path[i]];
  o[path[path.length - 1]] = val;
  return c;
};

function Text({ label, value, onChange, area, ltr, hint, rows }) {
  const P = area ? "textarea" : "input";
  return (
    <label>
      {label}
      <P {...(area ? { rows: rows || 4 } : { type: "text" })} value={value ?? ""} dir={ltr ? "ltr" : undefined} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="adm-hint">{hint}</span>}
    </label>
  );
}

// رمز X Conversion API: يُحفظ مشفّراً بزر مستقل، ولا تُعرض قيمته بعد الحفظ (فقط آخر 4 أحرف)
function XTokenField() {
  const [st, setSt] = useState(null);
  const [val, setVal] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    fetch("/api/secrets").then((r) => r.json()).then((j) => setSt(j.xPixelToken || null)).catch(() => {});
  }, []);
  async function save(value) {
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/secrets", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "xPixelToken", value }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setMsg(j.error || "تعذر الحفظ");
    setSt(j.xPixelToken);
    setVal("");
    setMsg(value ? "تم حفظ الرمز ✓" : "تم حذف الرمز");
  }
  return (
    <div className="note info" style={{ display: "grid", gap: 8 }}>
      <b>رمز X Conversion API</b>
      <span className="adm-hint">
        يرسل الاستفسار ونقرات واتساب والاتصال إلى X من الخادم مباشرة، فتُحسب حتى مع مانع الإعلانات، وبرقم التحويل نفسه فلا تتكرر. انسخه من X Ads ← مدير الأحداث ← Manual setup ← Generate access token. يعمل مع X Event ID أعلاه.
      </span>
      <div>
        الحالة:{" "}
        {!st ? "…" : st.set ? (
          <span className="ok">مفعّل ✓ (ينتهي بـ <span dir="ltr">…{st.tail}</span>{st.source === "env" ? "، من Vercel" : ""})</span>
        ) : (
          <span className="err">غير مضاف</span>
        )}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input type="password" dir="ltr" autoComplete="off" placeholder={st?.set ? "الصق رمزاً جديداً لاستبداله" : "الصق الرمز هنا"} value={val} onChange={(e) => setVal(e.target.value)} style={{ flex: "1 1 240px" }} />
        <button type="button" className="gold" disabled={busy || !val.trim()} onClick={() => save(val)}>حفظ الرمز</button>
        {st?.source === "panel" && (
          <button type="button" className="mini danger" disabled={busy} onClick={() => confirm("حذف رمز X Conversion API؟") && save("")}>حذف</button>
        )}
      </div>
      {msg && <span className="adm-hint">{msg}</span>}
    </div>
  );
}

function IconPick({ value, onChange }) {
  const custom = value && !ICONS[value];
  return (
    <label>
      الأيقونة
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <span className="adm-ic"><Icon name={value} size={22} /></span>
        <select value={value || ""} onChange={(e) => onChange(e.target.value)}>
          <option value="">بدون أيقونة</option>
          {custom && <option value={value}>{value} (إيموجي قديم)</option>}
          {Object.entries(ICONS).map(([k, [l]]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
      </div>
    </label>
  );
}

// inherit: نص خيار «نفس الخط الافتراضي» (القيمة الفارغة)
function FontPick({ label, value, onChange, inherit }) {
  const ok = isFont(value);
  const opt = (f) => (
    <option key={f} value={f} style={{ fontFamily: `"${f}"` }}>{f}</option>
  );
  return (
    <label>
      {label}
      <select value={ok ? value : ""} onChange={(e) => onChange(e.target.value)}>
        {inherit ? <option value="">{inherit}</option> : !ok && <option value="">اختر خطاً</option>}
        <optgroup label="خطوط عربية">{Object.keys(FONTS).filter((f) => !LATIN_FONTS.includes(f)).map(opt)}</optgroup>
        <optgroup label="خطوط إنجليزية">{LATIN_FONTS.map(opt)}</optgroup>
      </select>
    </label>
  );
}

function Img({ label, value, onChange, accept = "image/*", isVideo, file, presets }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function pick(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    setErr("");
    try {
      const blob = await uploadPresigned(`uploads/${uniqueName(f.name)}`, f, { access: "public", handleUploadUrl: "/api/upload", contentType: f.type || undefined });
      onChange(blob.url);
    } catch (x) {
      setErr("فشل الرفع: تخزين الصور (Vercel Blob) غير مربوط بالمشروع، أو انتهت جلسة الدخول. يمكنك مؤقتاً لصق رابط صورة في الحقل.");
    }
    setBusy(false);
    e.target.value = "";
  }
  return (
    <div className="adm-img">
      {!isVideo && !file && value ? <img src={value} alt="" /> : null}
      <div className="grow">
        <span style={{ fontSize: ".92rem", color: "#b6c0de" }}>{label}</span>
        <input type="text" dir="ltr" value={value ?? ""} placeholder="رابط أو ارفع ملف" onChange={(e) => onChange(e.target.value)} />
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <input type="file" accept={accept} onChange={pick} disabled={busy} />
          {busy && <span className="adm-hint">جارٍ الرفع...</span>}
          {value && !busy && (
            <button type="button" className="mini danger" onClick={() => onChange("")}>
              إزالة
            </button>
          )}
        </div>
        {err && <span className="err">{err}</span>}
        {presets && (
          <div className="adm-presets">
            {presets.map(([src, name, bg]) => (
              <button type="button" key={src} className={value === src ? "on" : ""} onClick={() => onChange(src)} title={src}>
                <img src={src} alt="" style={{ background: bg }} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// الشعارات الجاهزة المرفوعة في المشروع على GitHub (تُختار بضغطة)
const LOGOS = [
  ["/images/brand-icon.svg", "الأيقونة (مربع كحلي)", "#0b1628"],
  ["/images/brand-mark-light.svg", "الرمز بدون خلفية (ليلي، H أبيض)", "#0b1628"],
  ["/images/brand-mark-dark.svg", "الرمز بدون خلفية (نهاري، H كحلي)", "#f6f4ef"],
  ["/images/logo-horizontal-dark.svg", "الشعار الكامل الليلي", "#0b1628"],
  ["/images/logo-horizontal-light.svg", "الشعار الكامل النهاري", "#f6f4ef"],
];

function ItemCard({ title, index, total, onMove, onDelete, children }) {
  return (
    <div className="adm-card">
      <div className="adm-card-h">
        <b>{title}</b>
        <button type="button" className="mini" disabled={index === 0} onClick={() => onMove(-1)}>▲</button>
        <button type="button" className="mini" disabled={index === total - 1} onClick={() => onMove(1)}>▼</button>
        <button type="button" className="mini danger" onClick={onDelete}>حذف</button>
      </div>
      {children}
    </div>
  );
}

function List({ items, onChange, newItem, addLabel, title, render }) {
  const move = (i, d) => {
    const a = [...items];
    [a[i], a[i + d]] = [a[i + d], a[i]];
    onChange(a);
  };
  const patch = (i, key, val) => onChange(items.map((it, j) => (j === i ? { ...it, [key]: val } : it)));
  return (
    <>
      {items.map((it, i) => (
        <ItemCard
          key={i}
          index={i}
          total={items.length}
          title={title(it, i)}
          onMove={(d) => move(i, d)}
          onDelete={() => confirm("حذف هذا العنصر؟") && onChange(items.filter((_, j) => j !== i))}
        >
          {render(it, (k, v) => patch(i, k, v))}
        </ItemCard>
      ))}
      <button type="button" className="mini" onClick={() => onChange([...items, newItem()])}>
        + {addLabel}
      </button>
    </>
  );
}

// شريط لتكبير وتصغير قيمة، مع خانة رقم وزر إرجاع الافتراضي
function Range({ field, value, onChange }) {
  const [key, label, min, max, step, unit] = field;
  const v = Number.isFinite(Number(value)) ? Number(value) : DEFAULT_SIZES[key];
  return (
    <label className="adm-range">
      <span className="adm-range-h">
        {label}
        {v !== DEFAULT_SIZES[key] && (
          <button type="button" className="mini" onClick={() => onChange(DEFAULT_SIZES[key])} title={`الافتراضي ${DEFAULT_SIZES[key]}${unit}`}>
            افتراضي
          </button>
        )}
      </span>
      <span className="adm-range-row">
        <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => onChange(Number(e.target.value))} />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={v}
          dir="ltr"
          onChange={(e) => e.target.value !== "" && onChange(Math.min(max, Math.max(min, Number(e.target.value))))}
        />
        <span className="adm-hint">{unit}</span>
      </span>
    </label>
  );
}

function Sizes({ d, set, reset, setTheme }) {
  const s = { ...DEFAULT_SIZES, ...d.sizes };
  const t = d.theme;
  const fam = (f, fallback) => `"${isFont(f) ? f : fallback}", system-ui, sans-serif`;
  // نفس متغيرات الموقع لكن على المعاينة فقط، فترى التغيير قبل الحفظ
  const vars = {
    ...Object.fromEntries(sizeVars(s)),
    "--font-brand": fam(t.brandFont, t.headingFont || BRAND_THEME.headingFont),
    "--font-tag": fam(t.taglineFont, t.bodyFont || BRAND_THEME.bodyFont),
  };
  const fonts = fontsHref([t.brandFont, t.taglineFont, t.headingFont, t.bodyFont]);
  const ratio = ([key, label]) => (
    <label key={key}>
      {label}
      <select value={RATIOS[s[key]] ? s[key] : DEFAULT_SIZES[key]} onChange={(e) => set(key, e.target.value)}>
        {Object.entries(RATIOS).map(([k, l]) => (
          <option key={k} value={k}>{l}</option>
        ))}
      </select>
    </label>
  );
  return (
    <>
      {fonts && <link rel="stylesheet" href={fonts} />}
      <div className="note info">
        حرّك الشريط أو اكتب الرقم. المعاينة تتغير فوراً، والتعديل يظهر في الموقع بعد «حفظ التغييرات».
      </div>
      <div className="adm-card">
        <div className="adm-card-h">
          <b>الهيدر (أعلى الموقع)</b>
          <button type="button" className="mini" onClick={() => {
              reset(SIZE_FIELDS.header.map((f) => f[0]).concat("showBrandText"));
              setTheme("brandFont", "");
              setTheme("taglineFont", "");
            }}>إرجاع الكل</button>
        </div>
        {[
          ["على الكمبيوتر", vars],
          // نفس قواعد الجوال في globals.css
          ["على الجوال", { ...vars, "--logo-h": vars["--logo-h-m"], "--brand-name": `calc(${vars["--brand-name"]} * .85)`, "--brand-tag": `calc(${vars["--brand-tag"]} * .9)`, maxWidth: 380 }],
        ].map(([l, st]) => (
          <div key={l}>
            <span className="adm-hint">معاينة {l}</span>
            <div className="adm-preview" style={st}>
              <span className="brand">
                <BrandLogo b={d.brand} alt="" />
                {s.showBrandText !== false && <BrandText b={d.brand} />}
              </span>
            </div>
          </div>
        ))}
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input type="checkbox" checked={s.showBrandText !== false} onChange={(e) => set("showBrandText", e.target.checked)} />
          إظهار الاسم والسطر الإنجليزي بجانب الشعار (أخفِه إذا كان الشعار نفسه فيه كتابة)
        </label>
        <div className="row">
          <FontPick label="خط اسم الموقع بجانب الشعار" value={t.brandFont} onChange={(v) => setTheme("brandFont", v)} inherit={`نفس خط العناوين (${t.headingFont || BRAND_THEME.headingFont})`} />
          <FontPick label="خط السطر الإنجليزي تحت الاسم" value={t.taglineFont} onChange={(v) => setTheme("taglineFont", v)} inherit={`نفس خط النصوص (${t.bodyFont || BRAND_THEME.bodyFont})`} />
        </div>
        <span className="adm-hint">خط الاسم يُستخدم أيضاً في الفوتر. للسطر الإنجليزي جرّب الخطوط الإنجليزية مثل Montserrat أو Cinzel.</span>
        {SIZE_FIELDS.header.map((f) => (
          <Range key={f[0]} field={f} value={s[f[0]]} onChange={(v) => set(f[0], v)} />
        ))}
      </div>
      <div className="adm-card">
        <div className="adm-card-h">
          <b>الفوتر (أسفل الموقع)</b>
          <button type="button" className="mini" onClick={() => reset(SIZE_FIELDS.footer.map((f) => f[0]))}>إرجاع الكل</button>
        </div>
        <div className="adm-preview" style={{ ...vars, justifyContent: "center" }}>
          <FooterBrand c={{ ...d, sizes: s }} as="span" />
        </div>
        {SIZE_FIELDS.footer.map((f) => (
          <Range key={f[0]} field={f} value={s[f[0]]} onChange={(v) => set(f[0], v)} />
        ))}
      </div>
      <div className="adm-card">
        <div className="adm-card-h">
          <b>الصور</b>
          <button type="button" className="mini" onClick={() => reset(SIZE_FIELDS.images.map((f) => f[0]).concat(RATIO_FIELDS.map((f) => f[0])))}>إرجاع الكل</button>
        </div>
        <div className="row">{RATIO_FIELDS.map(ratio)}</div>
        <span className="adm-hint">«الشكل الأصلي» يعرض الصورة كاملة بدون قص، والأشكال الأخرى تقص أطراف الصورة لتناسب الشكل.</span>
        {SIZE_FIELDS.images.map((f) => (
          <Range key={f[0]} field={f} value={s[f[0]]} onChange={(v) => set(f[0], v)} />
        ))}
      </div>
    </>
  );
}

// قائمة نصوص تُكتب كل عنصر في سطر (الأسطر الفارغة تُتجاهل عند العرض في الموقع)
const lines = (a) => (Array.isArray(a) ? a : []).join("\n");
const splitLines = (v) => v.split("\n");

// حقول النسخة الإنجليزية: [المفتاح, العنوان, النوع, الحقول الداخلية]
// النوع: نص سطر واحد (افتراضي) | area نص طويل | lines كل عنصر في سطر | group مجموعة | list قائمة تُطابَق بترتيب العربية
const EN_PRICE_HINT = "اتركه فارغاً ليُحوَّل تلقائياً من العربي (ريال ← SAR)";
const EN_SECTIONS = [
  ["seo", "عنوان ووصف جوجل", [["title", "عنوان الصفحة في جوجل"], ["description", "وصف الصفحة في جوجل", "area"]]],
  ["brand", "اسم الموقع", [["name", "الاسم بجانب الشعار"], ["tagline", "السطر تحت الاسم"]]],
  ["hero", "الواجهة", [["badge", "الشارة أعلى العنوان"], ["title", "العنوان الرئيسي ({ } للذهبي)", "area"], ["subtitle", "النص التعريفي", "area"], ["primaryButton", "نص الزر الرئيسي"], ["secondaryButton", "نص الزر الثانوي"]]],
  ["titles", "العناوين", [["packages", "عنوان الباقات"], ["packagesSub", "وصف الباقات"], ["addons", "عنوان الإضافات"], ["addonsSub", "وصف الإضافات"], ["features", "عنوان المميزات"], ["gallery", "عنوان العروض"], ["video", "عنوان الفيديو"], ["contact", "عنوان التواصل"]]],
  ["packages", "الباقات", [["label", "العنوان الصغير فوق الاسم"], ["name", "اسم الباقة"], ["pricePrefix", "قبل السعر", "price"], ["unit", "بعد السعر", "price"], ["desc", "الوصف", "area"], ["features", "المزايا (كل ميزة في سطر)", "lines"]], "list"],
  [
    "security",
    "الأمن السيبراني (الشراكة)",
    [
      ["navLabel", "اسم القسم في القائمة"],
      ["badge", "الشارة أعلى العنوان"],
      ["title", "العنوان ({ } للذهبي)", "area"],
      ["subtitle", "النص تحت العنوان", "area"],
      ["partner", "بطاقة الشريك", "group", [["headline", "جملة الشراكة ({ } للذهبي)"], ["country", "الدولة والمدينة"], ["text", "نبذة الشراكة", "area"]]],
      ["services", "الخدمات", "list", [["title", "العنوان"], ["desc", "الوصف", "area"], ["points", "النقاط (كل نقطة في سطر)", "lines"]]],
      ["solutionsTitle", "عنوان المنصات والحلول"],
      ["solutions", "المنصات والحلول", "list", [["desc", "الوصف"]]],
      ["frameworksTitle", "عنوان الأطر والأنظمة"],
      ["credentialsTitle", "عنوان الشهادات"],
      ["sectorsTitle", "عنوان القطاعات"],
      ["sectors", "القطاعات (كل قطاع في سطر)", "lines"],
      ["stepsTitle", "عنوان خطوات العمل"],
      ["steps", "خطوات العمل", "list", [["title", "العنوان"], ["desc", "الوصف", "area"]]],
      ["faqTitle", "عنوان الأسئلة الشائعة"],
      ["faq", "الأسئلة الشائعة", "list", [["q", "السؤال"], ["a", "الجواب", "area"]]],
      ["priceLabel", "كلمة فوق السعر"],
      ["price", "السعر"],
      ["priceNote", "جملة بجانب السعر"],
      ["button", "نص الزر"],
      ["gallery", "الصور", "list", [["caption", "التعليق"]]],
      ["seoTitle", "عنوان صفحة /en/security في جوجل وعند المشاركة"],
      ["seoDescription", "وصف صفحة /en/security", "area"],
    ],
  ],
  ["addons", "الإضافات", [["title", "العنوان"], ["desc", "الوصف"], ["price", "السعر", "price"]], "list"],
  ["features", "المميزات", [["title", "العنوان"], ["desc", "الوصف", "area"]], "list"],
  ["trust", "قسم العقود الموثّقة", [["title", "العنوان"], ["subtitle", "النص تحت العنوان", "area"], ["points", "النقاط", "list", [["title", "العنوان"], ["desc", "الوصف", "area"]]], ["note", "جملة قبل الزر"], ["button", "نص الزر"]]],
  ["about", "من أنا", [["title", "عنوان القسم"], ["name", "الاسم"], ["role", "المسمى"], ["bio", "النبذة (كل فقرة في سطر)", "area"], ["highlights", "النقاط المميزة (كل نقطة في سطر)", "lines"], ["certTitle", "عنوان الوثيقة"], ["certText", "وصف الوثيقة", "area"], ["certExpiry", "تاريخ الانتهاء"]]],
  ["gallery", "الصور والعروض", [["caption", "التعليق"]], "list"],
  ["contact", "التواصل", [["availability", "نص التواصل"], ["message", "رسالة واتساب الجاهزة", "area"]]],
  ["form", "نموذج الاستفسار", [["title", "عنوان النموذج"], ["success", "رسالة النجاح ({number} = رقم الاستفسار)", "area"]]],
  ["footer", "الفوتر", [["text", "نص حقوق النشر"], ["city", "المدينة"]]],
];

const itemName = (it) => (it && typeof it === "object" ? it.name || it.title || it.caption || "" : "");

function EnFields({ fields, ar, en, onChange }) {
  const tr = en && typeof en === "object" ? en : {};
  const set = (k, v) => onChange({ ...tr, [k]: v });
  return fields.map(([k, label, type, sub]) => {
    const a = ar?.[k];
    if (type === "list") return <EnList key={k} label={label} fields={sub} ar={a} en={tr[k]} onChange={(v) => set(k, v)} />;
    if (type === "group")
      return (
        <div key={k} className="adm-card">
          <b>{label}</b>
          <EnFields fields={sub} ar={a} en={tr[k]} onChange={(v) => set(k, v)} />
        </div>
      );
    const isLines = type === "lines";
    const arText = isLines ? (Array.isArray(a) ? a.filter(Boolean).join(" · ") : "") : a;
    return (
      <Text
        key={k}
        label={label}
        ltr
        area={type === "area" || isLines}
        rows={isLines ? 4 : 3}
        value={isLines ? lines(tr[k]) : tr[k]}
        onChange={(v) => set(k, isLines ? splitLines(v) : v)}
        hint={type === "price" ? `${EN_PRICE_HINT}. بالعربي: ${arText || "—"}` : arText ? `بالعربي: ${arText}` : undefined}
      />
    );
  });
}

function EnList({ label, fields, ar, en, onChange }) {
  const items = Array.isArray(ar) ? ar : [];
  const tr = Array.isArray(en) ? en : [];
  const set = (i, v) => onChange(items.map((_, j) => (j === i ? v : tr[j] || {})));
  return (
    <div className="adm-card">
      <b>{label}</b>
      {!items.length && <span className="adm-hint">لا توجد عناصر في النسخة العربية بعد.</span>}
      {items.map((it, i) => (
        <div key={i} className="adm-card">
          <b>{i + 1}. {itemName(it)}</b>
          <EnFields fields={fields} ar={it} en={tr[i]} onChange={(v) => set(i, v)} />
        </div>
      ))}
    </div>
  );
}

function English({ d, setEn }) {
  return (
    <>
      <div className="note info">
        النسخة الإنجليزية تفتح على <a href="/en" target="_blank" dir="ltr">/en</a>، وزر «English / عربي» أعلى الموقع ينقل الزائر بين النسختين.
        اكتب هنا الترجمة فقط: الأسعار والصور والأيقونات وترتيب العناصر تُؤخذ من النسخة العربية، وأي خانة تتركها فارغة يظهر مكانها النص العربي.
        إذا أضفت أو حذفت باقة أو عنصراً في العربي، راجع ترجمته هنا لأن الترجمة تُطابَق بالترتيب.
      </div>
      {EN_SECTIONS.map(([key, label, fields, kind]) => (
        <details key={key} className="adm-card">
          <summary><b>{label}</b></summary>
          {kind === "list" ? (
            <EnList label={label} fields={fields} ar={d[key]} en={d.en?.[key]} onChange={(v) => setEn(key, v)} />
          ) : (
            <EnFields fields={fields} ar={d[key]} en={d.en?.[key]} onChange={(v) => setEn(key, v)} />
          )}
        </details>
      ))}
    </>
  );
}

// أقسام اللوحة: تظهر مربعات في الصفحة الرئيسية للوحة، وشريط تبويب في الشاشات الكبيرة
const GROUPS = [
  [
    "العمل والمال",
    [
      ["accounting", "المحاسبة", "wallet"],
      ["assistant", "المساعد الذكي", "chat"],
      ["inquiries", "الاستفسارات", "inbox"],
      ["ideas", "أفكار العملاء", "bulb"],
      ["docs", "العقود وعروض الأسعار", "file"],
      ["projects", "المشاريع والمفاتيح", "key"],
      ["stores", "متاجر العملاء", "store"],
      ["subs", "الاشتراكات والصيانة", "renew"],
      ["archive", "الأرشيف والملفات", "archive"],
      ["guide", "الدليل والتزاماتي", "book"],
    ],
  ],
  [
    "محتوى الموقع",
    [
      ["hero", "الواجهة", "layout"],
      ["packages", "الباقات والأسعار", "box"],
      ["discounts", "الخصومات", "star"],
      ["security", "الأمن السيبراني (الشراكة)", "shield"],
      ["addons", "الإضافات", "plusSq"],
      ["features", "المميزات", "star"],
      ["about", "من أنا والترخيص", "user"],
      ["gallery", "الصور والعروض", "image"],
      ["video", "الفيديو", "video"],
      ["titles", "العناوين", "heading"],
      ["pages", "الصفحات والفوتر", "pages"],
      ["english", "النسخة الإنجليزية", "globe"],
    ],
  ],
  [
    "الهوية والمظهر",
    [
      ["brand", "الهوية والشعار", "badge"],
      ["sizes", "الأحجام والخطوط", "type"],
      ["theme", "الألوان", "drop"],
    ],
  ],
  [
    "التواصل والتسويق",
    [
      ["contact", "التواصل", "phone"],
      ["social", "وسائل التواصل", "share"],
      ["seo", "SEO", "search"],
      ["tracking", "التتبع والإعلانات", "chart"],
    ],
  ],
];
const TABS = [["home", "الرئيسية", "home"], ...GROUPS.flatMap(([, items]) => items)];
const TAB_INFO = Object.fromEntries(TABS.map(([k, l, ic]) => [k, { label: l, icon: ic }]));

const COLOR_FIELDS = [
  ["bg", "لون الخلفية"],
  ["surface", "لون البطاقات"],
  ["text", "لون النص"],
  ["muted", "لون النص الثانوي"],
  ["primary", "اللون الرئيسي (الأزرار)"],
  ["buttonText", "لون نص الأزرار"],
  ["price", "لون الأسعار والأيقونات"],
];

const STATUS = { new: "جديد", progress: "قيد المتابعة", done: "تم الحل", archived: "مؤرشف" };

/* ---------- الاستفسارات ---------- */
function Inquiries({ form, setForm, onCount }) {
  const [items, setItems] = useState(null);
  const [info, setInfo] = useState({ db: true, turnstile: false });
  const [filter, setFilter] = useState("open");
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");

  async function load() {
    const r = await fetch("/api/inquiries");
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setErr(j.error || "تعذر التحميل");
    setItems(j.items);
    setInfo({ db: j.db, turnstile: j.turnstile, mail: j.mail });
    onCount(j.items.filter((i) => i.status === "new").length);
  }
  useEffect(() => {
    load();
  }, []);

  async function patch(id, body) {
    const r = await fetch("/api/inquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...body }) });
    if (r.ok) load();
    else setErr("تعذر التحديث");
  }
  async function remove(id) {
    if (!confirm(`حذف الاستفسار ${id} نهائياً؟`)) return;
    const r = await fetch(`/api/inquiries?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (r.ok) load();
  }

  const list = (items || []).filter((i) => {
    if (filter === "open" && (i.status === "done" || i.status === "archived")) return false;
    if (filter !== "open" && filter !== "all" && i.status !== filter) return false;
    const t = q.trim();
    return !t || [i.id, i.name, i.phone, i.email, i.message, i.service].some((v) => String(v || "").includes(t));
  });
  const wa = (p) => {
    const d = String(p || "").replace(/\D/g, "");
    return d ? `https://wa.me/${d.startsWith("0") ? "966" + d.slice(1) : d}` : null;
  };

  return (
    <>
      <div className="adm-card">
        <b>إعدادات نموذج «تواصل معنا»</b>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input type="checkbox" checked={form.show !== false} onChange={(e) => setForm("show", e.target.checked)} />
          إظهار النموذج في قسم التواصل
        </label>
        <Text label="عنوان النموذج" value={form.title} onChange={(v) => setForm("title", v)} />
        <Text label="رسالة النجاح ({number} = رقم الاستفسار)" value={form.success} onChange={(v) => setForm("success", v)} />
        <Text
          label="إيميل الإشعارات (يصلك عليه كل استفسار جديد وكل موافقة على عرض أو عقد)"
          ltr
          value={form.notifyEmail}
          onChange={(v) => setForm("notifyEmail", v)}
          hint={info.mail ? "الإرسال مفعّل ✓ (احفظ التغييرات بعد كتابة الإيميل). لأكثر من إيميل افصل بينها بفاصلة." : "اكتب الإيميل هنا، ثم أضف RESEND_API_KEY في Vercel ليبدأ الإرسال (التفاصيل في «الدليل الإرشادي»)."}
        />
        <span className="adm-hint">
          التحقق من الروبوتات (Cloudflare Turnstile):{" "}
          {info.turnstile ? <span className="ok">مفعّل ✓</span> : <span className="err">غير مفعّل، أضف TURNSTILE_SITE_KEY و TURNSTILE_SECRET_KEY في Vercel</span>}
        </span>
        <span className="adm-hint">الاستفسارات تصل هنا فقط (بدون بريد). إعدادات النموذج تُحفظ بزر «حفظ التغييرات» أعلى الصفحة، أما حالة الاستفسار والملاحظة فتُحفظ فوراً.</span>
      </div>

      {!info.db && <div className="note">قاعدة البيانات غير مربوطة، لذلك لن تُحفظ الاستفسارات.</div>}
      {err && <span className="err">{err}</span>}

      <div className="row">
        <label>
          عرض
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="open">المفتوحة (جديد + قيد المتابعة)</option>
            {Object.entries(STATUS).map(([k, l]) => (
              <option key={k} value={k}>{l}</option>
            ))}
            <option value="all">الكل</option>
          </select>
        </label>
        <Text label="بحث (رقم، اسم، جوال...)" value={q} onChange={setQ} />
      </div>

      {items === null ? (
        <p>جارٍ التحميل...</p>
      ) : list.length === 0 ? (
        <p className="adm-hint">لا توجد استفسارات هنا.</p>
      ) : (
        list.map((i) => (
          <div key={i.id} className="adm-card adm-inq">
            <div className="adm-inq-h">
              <b>{i.id}</b>
              <span className={"adm-pill " + i.status}>{STATUS[i.status] || i.status}</span>
              <time>{new Date(i.createdAt).toLocaleString("ar-SA-u-nu-latn", { dateStyle: "medium", timeStyle: "short" })}</time>
            </div>
            <div>
              <strong>{i.name}</strong>
              {i.service && <span className="adm-hint"> · {i.service}</span>}
              {sourceLabel(i.src) && <span className={"adm-pill" + (fromGoogleAds(i.src) ? " accepted" : "")} style={{ marginInlineStart: 8 }}>{sourceLabel(i.src)}</span>}
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {i.phone && <a href={`tel:${i.phone}`} dir="ltr" style={{ color: "#d4a84b" }}>{i.phone}</a>}
              {wa(i.phone) && <a href={wa(i.phone)} target="_blank" rel="noopener" style={{ color: "#7dffb0" }}>واتساب</a>}
              {i.email && (
                <a href={`mailto:${i.email}?subject=${encodeURIComponent("بخصوص استفسارك " + i.id)}`} dir="ltr" style={{ color: "#7cc4ff" }}>{i.email}</a>
              )}
            </div>
            <div className="msg">{i.message}</div>
            <div className="row">
              <label>
                الحالة
                <select value={i.status} onChange={(e) => patch(i.id, { status: e.target.value })}>
                  {Object.entries(STATUS).map(([k, l]) => (
                    <option key={k} value={k}>{l}</option>
                  ))}
                </select>
              </label>
              <label>
                ملاحظة داخلية (لا تظهر للعميل)
                <input type="text" defaultValue={i.note} onBlur={(e) => e.target.value !== (i.note || "") && patch(i.id, { note: e.target.value })} />
              </label>
            </div>
            <div>
              <button type="button" className="mini danger" onClick={() => remove(i.id)}>حذف</button>
            </div>
          </div>
        ))
      )}
    </>
  );
}

/* ---------- العقود وعروض الأسعار ---------- */
const DOC_TYPES = { quote: "عرض سعر", contract: "عقد", proposal: "مقترح", invoice: "فاتورة" };
// تاريخ بعد عدد أيام أو أشهر من تاريخ معيّن (YYYY-MM-DD)
const addDays = (d, n) => {
  const t = new Date(d + "T12:00:00");
  t.setDate(t.getDate() + n);
  return t.toLocaleDateString("en-CA");
};
const addMonths = (d, n) => {
  const t = new Date(d + "T12:00:00");
  t.setMonth(t.getMonth() + n);
  t.setDate(t.getDate() - 1);
  return t.toLocaleDateString("en-CA");
};
const INVOICE_TERMS = ["يُرجى سداد المبلغ بالتحويل البنكي قبل تاريخ الاستحقاق.", "هذه الفاتورة غير خاضعة لضريبة القيمة المضافة (مقدّم الخدمة غير مسجّل في الضريبة)."];
const SUPPORT_FEATURES = [
  "إصلاح الأعطال والأخطاء البرمجية",
  "تحديثات الأمان والحماية والنسخ الاحتياطي",
  "متابعة عمل الاستضافة والنطاق وشهادة الأمان",
  "تعديلات بسيطة على المحتوى والصور",
  "الرد على الاستفسارات خلال يوم عمل",
];
const DOC_STATUS = { draft: "مسودة", sent: "مُرسل", accepted: "تمت الموافقة", cancelled: "ملغي" };
// تاريخ اليوم بتوقيت جهاز المستخدم (وليس UTC)
const today = () => new Date().toLocaleDateString("en-CA");
const money = (n) => Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });
const toLines = (v) => (v || []).join("\n");
const fromLines = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);

// يقرأ الملف كـ base64 بدون بادئة data:
const readB64 = (f) =>
  new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(",")[1] || "");
    r.onerror = no;
    r.readAsDataURL(f);
  });

function blankDoc(type, k) {
  return {
    type,
    number: "",
    date: today(),
    validDays: type === "quote" ? Number(k.validDays) || 15 : 0,
    title: "",
    subtitle: "",
    intro: "",
    client: { name: "", company: "", idNumber: "", phone: "", email: "", city: "" },
    sections: [],
    discount: 0,
    discountType: "amount",
    vatRate: type === "invoice" ? 0 : Number(k.vatRate) || 0,
    recurring: [],
    support: [],
    payments: [],
    duration: "",
    terms: type === "invoice" ? [...INVOICE_TERMS] : [...((type === "contract" ? k.contractTerms : k.quoteTerms) || [])],
    annex: [],
    attachments: [],
    ref: "",
    period: { start: "", end: "" },
    dueDate: type === "invoice" ? addDays(today(), 7) : "",
    status: "draft",
  };
}

// إضافة بند «دعم فني لمدة X شهراً» بتواريخه، وتحديث مدة العقد وبنوده (ثابت، لا يعتمد على الذكاء الاصطناعي)
function withSupport(doc, { start, months, price }) {
  const m = Math.max(1, Number(months) || 12);
  const end = addMonths(start, m);
  const label = m === 12 ? "سنة كاملة" : `${m} شهراً`;
  const section = {
    title: `دعم فني وصيانة لمدة ${label}`,
    desc: `من ${start} إلى ${end}`,
    qty: 1,
    price: Number(price) || 0,
    note: "يبدأ من تاريخ بداية الدعم المذكور",
    features: [...SUPPORT_FEATURES],
    tags: [],
  };
  const term = `يلتزم الطرف الأول بتقديم الدعم الفني والصيانة لمدة ${label} تبدأ من ${start} وتنتهي في ${end}، ويشمل ذلك ما ورد في بند الدعم الفني، ولا يشمل تطوير خصائص جديدة إلا باتفاق منفصل.`;
  return {
    ...doc,
    sections: [...(doc.sections || []).filter((s) => !/^دعم فني وصيانة لمدة/.test(s.title)), section],
    period: { start: doc.period?.start || start, end: end > (doc.period?.end || "") ? end : doc.period.end },
    terms: [...(doc.terms || []).filter((t) => !/^يلتزم الطرف الأول بتقديم الدعم الفني/.test(t)), term],
  };
}

function SupportAdder({ doc, setDoc }) {
  const [o, setO] = useState({ start: doc.period?.start || today(), months: 12, price: "" });
  return (
    <div className="adm-card">
      <b>دعم فني لمدة محددة</b>
      <span className="adm-hint">يضيف بنداً بتاريخ البداية والنهاية ومزايا الدعم، وبند التزام في العقد، ويحدّث مدة العقد.</span>
      <div className="row3">
        <label>من تاريخ<input type="date" value={o.start} onChange={(e) => setO({ ...o, start: e.target.value })} /></label>
        <label>المدة (شهر)<input type="number" min="1" max="60" value={o.months} onChange={(e) => setO({ ...o, months: e.target.value })} /></label>
        <label>السعر<input type="number" min="0" value={o.price} onChange={(e) => setO({ ...o, price: e.target.value })} /></label>
      </div>
      <button type="button" className="gold" disabled={!o.start} onClick={() => setDoc(withSupport(doc, o))}>إضافة بند الدعم الفني</button>
    </div>
  );
}

// مساعد التسعير: يقارن البنود بالباقات والإضافات والعروض السابقة ويقترح سعراً لا يبتعد عنها كثيراً
function PriceAdvisor({ doc, setDoc }) {
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");
  const VERDICT = { fair: ["ok", "الأسعار مناسبة"], low: ["err", "الأسعار أقل من المعتاد"], high: ["err", "الأسعار أعلى من المعتاد"], mixed: ["", "بعض البنود تحتاج مراجعة"] };
  async function ask() {
    setBusy(true);
    setErr("");
    const r = await fetch("/api/docs/price", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ doc }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setErr(j.error || "تعذر الاقتراح");
    setRes(j.advice);
  }
  const apply = (list) => setDoc({ ...doc, sections: doc.sections.map((s, i) => { const x = list.find((y) => y.index === i); return x ? { ...s, price: Math.round(x.suggested) } : s; }) });
  return (
    <div className="adm-card">
      <div className="adm-card-h">
        <b>مساعد التسعير</b>
        <button type="button" className="gold" disabled={busy || !doc.sections.length} onClick={ask}>{busy ? "جارٍ المقارنة..." : "اقترح السعر"}</button>
      </div>
      <span className="adm-hint">يقارن بنودك بباقات موقعك وإضافاته وعروضك السابقة، حتى لا يكون السعر أقل بكثير أو أعلى بكثير منها.</span>
      {err && <span className="err">{err}</span>}
      {res && (
        <>
          <span className={VERDICT[res.verdict]?.[0]}>{VERDICT[res.verdict]?.[1]}: {res.summary}</span>
          {res.sections.map((x) => (
            <div key={x.index} className="acc-recv">
              <span>
                <b>{doc.sections[x.index]?.title || `بند ${x.index + 1}`}</b>: الحالي {money(doc.sections[x.index]?.price)} ← المقترح <b>{money(x.suggested)}</b>
                <small>النطاق المناسب {money(x.min)} – {money(x.max)} · {x.why}</small>
              </span>
              <button type="button" className="mini" onClick={() => apply([x])}>طبّق</button>
            </div>
          ))}
          <span>الإجمالي المقترح <b>{money(res.total.suggested)}</b> ريال (المناسب {money(res.total.min)} – {money(res.total.max)})</span>
          {res.notes?.length > 0 && <ul>{res.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>}
          <button type="button" className="gold" onClick={() => apply(res.sections)}>طبّق كل الأسعار المقترحة</button>
        </>
      )}
    </div>
  );
}

// فكرة العميل بالذكاء الاصطناعي: يكتب وصف المشروع وملحقه فقط. الأسعار من الباقة المنشورة كما هي،
// وإن لم تُختر باقة يختارها الذكاء الاصطناعي وتُبنى بأسعارها. ما يخرج عن الباقة يرجع في extras ليسعّره المالك.
async function ideaToQuote(doc, idea, { packages = [], addons, siteFeatures, freeMonths } = {}) {
  const r = await fetch("/api/docs/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idea, client: doc.client?.company || doc.client?.name, sections: doc.sections }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "تعذر التوليد");
  const o = j.out || {};
  let next = { ...doc };
  const pkg = !doc.sections?.length && o.pkg ? packages.find((p) => String(p.name).trim() === o.pkg) : null;
  if (pkg) {
    const built = quoteFromPackage(pkg, { freeMonths }, { addons, siteFeatures });
    next = { ...next, title: built.title, sections: built.sections, recurring: built.recurring, support: built.support };
  }
  next = {
    ...next,
    title: o.title || next.title,
    subtitle: o.subtitle || next.subtitle,
    intro: o.intro || next.intro,
    annex: [...(next.annex || []), ...(o.annex || [])],
  };
  // الباقة المختارة تغيّر الإجمالي، فيُعاد اقتراح الدفعات
  if (pkg && doc.payments?.length) next = { ...next, payments: paymentPlan(next) };
  return { doc: next, pkg: pkg?.name || "", extras: (o.extras || []).filter(Boolean) };
}

// ملاحظة للمالك بما يخرج عن الباقة (لا تُضاف للعرض)
const extrasNote = (x) => (x.extras.length ? ` طلبات خارج الباقة، سعّرها بنفسك إن أردت إضافتها: ${x.extras.join("، ")}.` : "");

function Payments({ doc, setDoc }) {
  const list = doc.payments || [];
  const total = docTotals(doc).total;
  const sum = list.reduce((n, p) => n + (Number(p.amount) || 0), 0);
  const set = (v) => setDoc({ ...doc, payments: v, terms: v.length ? withPaymentTerm(doc.terms) : doc.terms });
  return (
    <div className="adm-card">
      <div className="adm-card-h">
        <b>جدول الدفعات</b>
        <button type="button" className="mini" disabled={!total} onClick={() => set(paymentPlan(doc))}>اقترح الدفعات حسب الإجمالي</button>
      </div>
      <span className="adm-hint">يظهر للعميل كجدول: كل دفعة ومتى تُدفع ومبلغها. بعد تغيير الأسعار اضغط «اقترح الدفعات» أو عدّل المبالغ.</span>
      <List
        items={list}
        onChange={set}
        addLabel="إضافة دفعة"
        title={(p, i) => `${i + 1}. ${p.title || "دفعة"} · ${money(p.amount)} ريال`}
        newItem={() => ({ title: "", when: "", amount: 0 })}
        render={(p, setP) => (
          <>
            <Text label="اسم الدفعة (مثل: الدفعة الأولى 50%)" value={p.title} onChange={(v) => setP("title", v)} />
            <Text label="متى تُدفع (مثل: عند التعاقد)" value={p.when} onChange={(v) => setP("when", v)} />
            <label>
              المبلغ (ريال)
              <input type="number" min="0" value={p.amount} onChange={(e) => setP("amount", Number(e.target.value))} />
            </label>
          </>
        )}
      />
      {list.length > 0 &&
        (Math.round(sum) === Math.round(total) ? (
          <span className="ok">مجموع الدفعات يساوي الإجمالي ✓</span>
        ) : (
          <span className="err">مجموع الدفعات {money(sum)} لا يساوي الإجمالي {money(total)}. اضغط «اقترح الدفعات» أو عدّل المبالغ.</span>
        ))}
    </div>
  );
}

function IdeaCard({ doc, setDoc, ai, packages, addons, siteFeatures }) {
  const [idea, setIdea] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [extras, setExtras] = useState([]);
  async function run() {
    setBusy(true);
    setErr("");
    try {
      const x = await ideaToQuote(doc, idea, { packages, addons, siteFeatures });
      setDoc(x.doc);
      setExtras(x.extras);
      setIdea("");
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  }
  return (
    <div className="adm-card">
      <b>فكرة العميل بالذكاء الاصطناعي</b>
      <span className="adm-hint">اكتب فكرة العميل، فيكتب الذكاء الاصطناعي وصف المشروع وملحقه. الأسعار والدعم من الباقة كما هي، وما يخرج عن الباقة يظهر هنا لتسعّره بنفسك.</span>
      <Text label="فكرة العميل" area rows={4} value={idea} onChange={setIdea} />
      {err && <span className="err">{err}</span>}
      {extras.length > 0 && (
        <div className="note">
          طلبات خارج الباقة (لم تُضف للعرض، سعّرها وأضفها كبند إن أردت):
          <ul>{extras.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      )}
      <button type="button" className="gold" style={{ justifySelf: "start" }} disabled={!ai || busy || !idea.trim()} onClick={run} title={ai ? "" : "يتطلب ANTHROPIC_API_KEY في Vercel"}>
        {busy ? "جارٍ التوليد... (حتى دقيقة)" : "ولّد البنود من الفكرة"}
      </button>
    </div>
  );
}

// بناء عرض سعر أو عقد من باقة تفصيلية: السعر والمواصفات الكاملة والمشمول وغير المشمول والتسليم والدعم من lib/service-packages.js
function docFromServicePackage(base, slug, customFeatures, discounts, addon, extras = []) {
  const picked = packageForDoc(slug);
  if (picked && isAnnualPlan(picked)) {
    const built = buildPackageDoc({
      type: base.type === "contract" ? "contract" : "quote",
      slug,
      client: base.client,
      customFeatures,
      discounts,
      addon: !!addon,
      extras,
      validDays: base.validDays,
      vatRate: base.vatRate,
    });
    return built ? { ...base, ...built } : base;
  }
  const parts = packageDocPartsForOffer(slug, { customFeatures }, Date.now(), discounts);
  if (!parts) return base;
  const kind = base.type === "contract" ? "عقد" : "عرض سعر";
  const extraSecs = (extras || []).map((id) => addonSection(id)).filter(Boolean);
  const extraNote = extraSecs.length ? ` مع خدمات إضافية: ${extraSecs.map((x) => `${x.title.replace(/^خدمة إضافية: /, "")} (${formatPrice(x.price)} ريال)`).join("، ")}.` : "";
  const doc = {
    ...base,
    title: parts.title,
    intro: parts.discount
      ? `${kind} لباقة ${parts.title} بسعرها الأصلي ${formatPrice(parts.discount.list)} ريال مع ${parts.discount.label}، فيكون السعر بعد الخصم ${formatPrice(parts.discount.price)} ريال، بالمواصفات الكاملة في الملحق.`
      : `${kind} لباقة ${parts.title} بسعر ${formatPrice(parts.sections[0].price)} ريال، بالمواصفات الكاملة في الملحق.` + extraNote,
    ...(parts.discount ? { discount: parts.discount.amount, discountType: "amount" } : {}),
    sections: [...parts.sections, ...extraSecs],
    duration: parts.duration,
    support: parts.support,
    annex: parts.annex,
    pkg: parts.pkg,
    customFeatures: parts.customFeatures,
  };
  return { ...doc, payments: paymentPlan(doc), terms: withPaymentTerm(doc.terms) };
}

// يحدّث ملحق «الميزات الخاصة» في وثيقة الباقة المؤسسية بدون المساس ببقية البنود
function withCustomFeatures(doc, list) {
  const p = packageForDoc(doc.pkg);
  if (!p?.customFeatures) return doc;
  const fresh = packageDocPartsForOffer(p, { customFeatures: list });
  const block = fresh.annex.find((a) => a.title.startsWith("الميزات البرمجية الخاصة"));
  const annex = (doc.annex || []).filter((a) => !String(a.title || "").startsWith("الميزات البرمجية الخاصة"));
  return { ...doc, customFeatures: list, annex: [...annex, block] };
}

function ServicePackagePicker({ k, onPick }) {
  const [type, setType] = useState("quote");
  const [cat, setCat] = useState(CATEGORIES[0].id);
  const [slug, setSlug] = useState("");
  const [client, setClient] = useState({ name: "", phone: "" });
  const [custom, setCustom] = useState(["", "", ""]);
  const [addon, setAddon] = useState(false);
  const [extras, setExtras] = useState([]);
  const [discounts, setDiscounts] = useState(null);
  useEffect(() => {
    fetch("/api/discounts").then((r) => (r.ok ? r.json() : null)).then((j) => j && setDiscounts(j.discounts)).catch(() => {});
  }, []);
  const p = packageBySlug(slug);
  const list = SERVICE_PACKAGES.filter((x) => x.cat === cat);
  return (
    <div className="adm-card">
      <b>عرض سعر أو عقد من باقة</b>
      <span className="adm-hint">اختر الباقة فتنكتب في الوثيقة تلقائياً بسعرها ومواصفاتها الكاملة، والمشمول وغير المشمول، ومدة التسليم والتعديلات والدعم. نفس البيانات المعروضة في صفحات الباقات على الموقع.</span>
      <div className="acc-chips small">
        {[["quote", "عرض سعر"], ["contract", "عقد"]].map(([v, l]) => (
          <button key={v} type="button" className={type === v ? "on" : ""} onClick={() => setType(v)}>{l}</button>
        ))}
      </div>
      <div className="acc-chips small">
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" className={cat === c.id ? "on" : ""} onClick={() => { setCat(c.id); setSlug(""); setAddon(false); }}>{c.ar}</button>
        ))}
      </div>
      <div className="acc-chips small">
        {list.map((x) => (
          <button key={x.slug} type="button" className={slug === x.slug ? "on" : ""} onClick={() => { setSlug(x.slug); setAddon(false); setExtras([]); }}>{x.ar} · {formatPrice(packageSellPrice(x, Date.now(), discounts))}{isYearly(x) ? " سنوياً" : ""}</button>
        ))}
      </div>
      {p && (
        <>
          <div className="row">
            <Text label="اسم العميل (اختياري)" value={client.name} onChange={(v) => setClient({ ...client, name: v })} />
            <Text label="الجوال (اختياري)" ltr value={client.phone} onChange={(v) => setClient({ ...client, phone: v })} />
          </div>
          {p.included &&
            INTRO_ADDONS.filter((a) => a.price != null).map((a) => (
              <label key={a.id}>
                <input type="checkbox" checked={extras.includes(a.id)} onChange={(e) => setExtras(e.target.checked ? [...extras, a.id] : extras.filter((x) => x !== a.id))} /> خدمة إضافية: {a.ar} — {formatPrice(a.price)} ريال
              </label>
            ))}
          {isAnnualPlan(p) && (
            <label>
              <input type="checkbox" checked={addon} onChange={(e) => setAddon(e.target.checked)} /> {LOCAL_HOSTING_ADDON.ar} — {formatPrice(LOCAL_HOSTING_ADDON.price)} ريال سنوياً
            </label>
          )}
          {p.customFeatures > 0 && (
            <>
              <span className="acc-lbl">الميزات البرمجية الخاصة (حتى {p.customFeatures})، تُكتب بالاسم في الوثيقة</span>
              {custom.slice(0, p.customFeatures).map((v, i) => (
                <Text key={i} label={`الميزة ${i + 1}`} value={v} onChange={(x) => setCustom(custom.map((y, j) => (j === i ? x : y)))} />
              ))}
            </>
          )}
          <div className="note info">
            {packageTitle(p, "ar")}: <b style={{ color: "#d4a84b" }}>{formatPrice(packageSellPrice(p, Date.now(), discounts))} ريال{isAnnualPlan(p) ? " سنوياً" : ""}</b>
            {addon ? ` + ${LOCAL_HOSTING_ADDON.ar} ${formatPrice(LOCAL_HOSTING_ADDON.price)} ريال سنوياً` : ""} · {isAnnualPlan(p) ? p.term[0] : p.delivery ? `التسليم ${p.delivery[0]}` : p.term?.[0]} ·{" "}
            <a href={packagePath(p)} target="_blank" rel="noopener">صفحة الباقة</a>
          </div>
          <button
            type="button"
            className="primary"
            style={{ justifySelf: "start" }}
            onClick={() => {
              const base = blankDoc(type, k);
              const doc = docFromServicePackage({ ...base, client: { ...base.client, name: client.name.trim(), phone: client.phone.trim() } }, p.slug, custom, discounts, addon, extras);
              onPick(doc);
            }}
          >
            إنشاء {type === "contract" ? "العقد" : "عرض السعر"} من الباقة
          </button>
        </>
      )}
    </div>
  );
}

// بداية عرض السعر: العميل، ثم باقة واحدة بمستواها أو مشروع خاص، وفكرة العميل اختيارياً
function QuoteStarter({ k, packages = [], addons, siteFeatures, ai, onDone, onCancel }) {
  const offers = packages.map((p) => ({ p, o: packageOptions(p) })).filter((x) => x.o.name && (x.o.once.length || x.o.monthly.length));
  const [c, setC] = useState({ name: "", phone: "", pkg: offers.length ? 0 : -1, once: 0, oncePrice: "", monthly: 0, monthlyPrice: "", billing: "monthly", freeMonths: 1, idea: "" });
  const [busy, setBusy] = useState(false);
  const set = (key, v) => setC({ ...c, [key]: v });
  const cur = offers[c.pkg];
  const o = cur?.o;
  const once = o?.once[c.once];
  const mon = o && !o.purchase && c.monthly >= 0 ? o.monthly[c.monthly] : null;
  const built = cur ? quoteFromPackage(cur.p, c, { addons, siteFeatures }) : null;
  const range = (t) => `${t.price} ${t.unit}`.trim();
  const pickPkg = (i) => setC({ ...c, pkg: i, once: 0, oncePrice: "", monthly: 0, monthlyPrice: "", billing: "monthly" });

  async function create() {
    setBusy(true);
    const base = blankDoc("quote", k);
    let doc = { ...base, client: { ...base.client, name: c.name.trim(), phone: c.phone.trim() } };
    doc = built
      ? { ...doc, title: built.title, sections: built.sections, recurring: built.recurring, support: built.support }
      : { ...doc, support: supportPoints({ purchase: true, freeMonths: c.freeMonths, maintenance: maintenanceTier(packages) }) };
    let note = "";
    if (c.idea.trim()) {
      try {
        const x = await ideaToQuote(doc, c.idea.trim(), { packages, addons, siteFeatures, freeMonths: c.freeMonths });
        doc = x.doc;
        note = `${!built && x.pkg ? `اختار الذكاء الاصطناعي باقة «${x.pkg}» بسعرها المنشور.` : !built ? "لم تناسب الفكرة أي باقة، فأضف البنود وأسعارها بنفسك." : ""}${extrasNote(x)} راجع العرض ثم احفظه.`.trim();
      } catch (x) {
        note = `أُنشئ العرض بدون فكرة العميل: ${x.message}`;
      }
    }
    doc = { ...doc, payments: paymentPlan(doc), terms: withPaymentTerm(doc.terms) };
    setBusy(false);
    onDone(doc, note);
  }

  return (
    <div className="adm-card" style={{ borderColor: "#d4a84b88" }}>
      <div className="adm-card-h">
        <b>عرض سعر جديد</b>
        <button type="button" className="mini" onClick={onCancel}>إلغاء</button>
      </div>
      <div className="row">
        <Text label="اسم العميل" value={c.name} onChange={(v) => set("name", v)} />
        <Text label="الجوال (لإرسال الرابط واتساب)" ltr value={c.phone} onChange={(v) => set("phone", v)} />
      </div>

      <span className="acc-lbl">الباقة</span>
      <div className="acc-chips small">
        {offers.map((x, i) => (
          <button key={i} type="button" className={c.pkg === i ? "on" : ""} onClick={() => pickPkg(i)}>{x.o.name}</button>
        ))}
        <button type="button" className={c.pkg === -1 ? "on" : ""} onClick={() => pickPkg(-1)}>اختيار الباقة من فكرة العميل</button>
      </div>

      {o && o.once.length > 0 && (
        <>
          {o.once.length > 1 && (
            <div className="acc-chips small">
              {o.once.map((t, i) => (
                <button key={i} type="button" className={c.once === i ? "on" : ""} onClick={() => setC({ ...c, once: i, oncePrice: "" })}>{t.label} · {range(t)}</button>
              ))}
            </div>
          )}
          <label>
            {once.label} (يُدفع مرة واحدة) · النطاق المنشور {range(once)}
            <input type="number" min="0" placeholder={String(once.min)} value={c.oncePrice} onChange={(e) => set("oncePrice", e.target.value)} />
          </label>
        </>
      )}

      {o && !o.purchase && o.monthly.length > 0 && (
        <>
          <span className="acc-lbl">الاشتراك</span>
          <div className="acc-chips small">
            {o.monthly.map((t, i) => (
              <button key={i} type="button" className={c.monthly === i ? "on" : ""} onClick={() => setC({ ...c, monthly: i, monthlyPrice: "" })}>{t.label} · {range(t)}</button>
            ))}
            <button type="button" className={c.monthly === -1 ? "on" : ""} onClick={() => set("monthly", -1)}>بدون اشتراك</button>
          </div>
          {mon && (
            <>
              <label>
                الرسم الشهري · النطاق المنشور {range(mon)}
                <input type="number" min="0" placeholder={String(mon.min)} value={c.monthlyPrice} onChange={(e) => set("monthlyPrice", e.target.value)} />
              </label>
              {o.annual && (
                <div className="acc-chips small">
                  <button type="button" className={c.billing === "monthly" ? "on" : ""} onClick={() => set("billing", "monthly")}>دفع شهري</button>
                  <button type="button" className={c.billing === "annual" ? "on" : ""} onClick={() => set("billing", "annual")}>دفع سنوي (شهران مجاناً)</button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {(!o || o.purchase) && (
        <>
          <span className="acc-lbl">دعم إصلاح الأعطال المجاني بعد التسليم</span>
          <div className="acc-chips small">
            {[[1, "شهر"], [2, "شهرين"]].map(([v, l]) => (
              <button key={v} type="button" className={c.freeMonths === v ? "on" : ""} onClick={() => set("freeMonths", v)}>{l}</button>
            ))}
          </div>
        </>
      )}

      <Text
        label={o ? "فكرة العميل أو ما يختلف فيه عن الباقة (اختياري)" : "فكرة العميل"}
        area
        rows={4}
        value={c.idea}
        onChange={(v) => set("idea", v)}
        hint={ai ? "يكتب الذكاء الاصطناعي وصف المشروع وملحقه، ويختار الباقة إن لم تخترها. الأسعار والدعم من الباقات كما هي، وما يخرج عن الباقة يظهر لك لتسعّره بنفسك." : "لاستخدام فكرة العميل أضف ANTHROPIC_API_KEY في Vercel. يمكنك الآن إنشاء العرض وكتابة البنود يدوياً."}
      />

      {built && (
        <div className="note info">
          {built.sections.map((s) => `${s.title}: ${money(s.price * s.qty)}`).join(" + ")} = <b style={{ color: "#d4a84b" }}>{money(built.sections.reduce((n, s) => n + s.price * s.qty, 0))} ريال عند البدء</b>
          {built.recurring.map((r, i) => <div key={i}>{r}</div>)}
        </div>
      )}
      <button type="button" className="primary" style={{ justifySelf: "start" }} disabled={busy} onClick={create}>
        {busy ? "جارٍ التوليد... (حتى دقيقة)" : "إنشاء العرض"}
      </button>
    </div>
  );
}

function DocEditor({ doc, setDoc, k, items, ai, packages, addons, siteFeatures, onSave, onCancel, saving }) {
  const set = (key, v) => setDoc({ ...doc, [key]: v });
  const setClient = (key, v) => setDoc({ ...doc, client: { ...doc.client, [key]: v } });
  const t = docTotals(doc);
  // وثيقة أخرى بنفس الرقم (مثلاً عند إعادة استيراد نفس العرض مع ملف الخصائص)
  const num = String(doc.number || "").trim().toUpperCase();
  const dup = num && (items || []).find((x) => x.id !== doc.id && String(x.number || "").trim().toUpperCase() === num);
  const canReplace = dup && dup.status !== "accepted" && dup.status !== "cancelled";
  return (
    <div className="adm-card" style={{ borderColor: "#d4a84b88" }}>
      <div className="adm-card-h">
        <b>{doc.id ? `تعديل ${doc.number}` : `${DOC_TYPES[doc.type]} ${doc.type === "invoice" ? "جديدة" : "جديد"}`}</b>
        <button type="button" className="mini" onClick={onCancel}>إغلاق بدون حفظ</button>
      </div>
      <div className="row">
        <label>
          النوع
          <select value={doc.type} onChange={(e) => set("type", e.target.value)}>
            <option value="quote">عرض سعر</option>
            <option value="contract">عقد تقديم خدمات</option>
            <option value="proposal">مقترح مشروع / وثيقة متطلبات (بدون أسعار)</option>
            <option value="invoice">فاتورة</option>
          </select>
        </label>
        <Text label="رقم الوثيقة (اتركه فارغاً للترقيم التلقائي)" ltr value={doc.number} onChange={(v) => set("number", v)} />
      </div>
      {packageForDoc(doc.pkg) && (
        <div className="note info">
          مبنية على باقة: <b>{packageTitle(packageForDoc(doc.pkg), "ar")}</b> ({formatPrice(packageForDoc(doc.pkg).price)} ريال)
          {packageForDoc(doc.pkg).customFeatures > 0 && !(doc.status === "accepted") && (
            <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
              {[0, 1, 2].slice(0, packageForDoc(doc.pkg).customFeatures).map((i) => (
                <Text
                  key={i}
                  label={`الميزة الخاصة ${i + 1}`}
                  value={(doc.customFeatures || [])[i] || ""}
                  onChange={(v) => {
                    const next = [0, 1, 2].map((j) => (j === i ? v : (doc.customFeatures || [])[j] || ""));
                    setDoc(withCustomFeatures(doc, next));
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}
      {dup && (
        <div className="note">
          الرقم {dup.number} مستخدم في وثيقة محفوظة ({DOC_STATUS[dup.status]}).
          {canReplace
            ? " إذا هذا نفس العرض بعد التحديث، حدّث الوثيقة الموجودة فيبقى نفس الرابط اللي أرسلته للعميل. أو غيّر الرقم لإنشاء وثيقة مستقلة."
            : " غيّر الرقم لإنشاء وثيقة جديدة، لأن الوثيقة الموجودة مقفلة."}
          {canReplace && (
            <div style={{ marginTop: 8 }}>
              <button type="button" className="mini" onClick={() => setDoc({ ...doc, id: dup.id, token: dup.token, status: dup.status })}>
                تحديث الوثيقة الموجودة {dup.number} بهذه البيانات (نفس الرابط)
              </button>
            </div>
          )}
        </div>
      )}
      <div className="row">
        <label>
          التاريخ
          <input type="date" value={doc.date} onChange={(e) => set("date", e.target.value)} />
        </label>
        {doc.type === "quote" ? (
          <label>
            صلاحية العرض بالأيام (0 = بدون صلاحية)
            <input type="number" min="0" max="365" value={doc.validDays} onChange={(e) => set("validDays", Number(e.target.value))} />
          </label>
        ) : doc.type === "invoice" ? (
          <label>
            تاريخ الاستحقاق
            <input type="date" value={doc.dueDate || ""} onChange={(e) => set("dueDate", e.target.value)} />
          </label>
        ) : (
          <Text label="مبني على عرض رقم (اختياري)" ltr value={doc.ref} onChange={(v) => set("ref", v)} />
        )}
      </div>
      {doc.type === "invoice" && (
        <Text label="مبنية على عقد / عرض رقم (يُخصم المبلغ من المتبقي على العميل عند الدفع)" ltr value={doc.ref} onChange={(v) => set("ref", v)} />
      )}
      {doc.type === "contract" && (
        <div className="row">
          <label>
            مدة العقد: من
            <input type="date" value={doc.period?.start || ""} onChange={(e) => set("period", { ...doc.period, start: e.target.value })} />
          </label>
          <label>
            إلى
            <input type="date" value={doc.period?.end || ""} onChange={(e) => set("period", { ...doc.period, end: e.target.value })} />
          </label>
        </div>
      )}
      {(doc.type === "contract" || doc.type === "quote") && <SupportAdder doc={doc} setDoc={setDoc} />}
      <Text label="العنوان (مثل: موقع سبا متكامل)" value={doc.title} onChange={(v) => set("title", v)} />
      <Text label="سطر تحت العنوان (مثل: مع الدفع الإلكتروني)" value={doc.subtitle} onChange={(v) => set("subtitle", v)} />
      <Text label="وصف مختصر" area rows={2} value={doc.intro} onChange={(v) => set("intro", v)} />

      <div className="adm-card">
        <b>العميل</b>
        <div className="row">
          <Text label="اسم العميل / الممثل" value={doc.client.name} onChange={(v) => setClient("name", v)} />
          <Text label="المنشأة (اختياري)" value={doc.client.company} onChange={(v) => setClient("company", v)} />
        </div>
        <div className="row">
          <Text label="رقم الهوية / السجل التجاري (للعقود)" ltr value={doc.client.idNumber} onChange={(v) => setClient("idNumber", v)} />
          <Text label="الجوال (لإرسال الرابط واتساب)" ltr value={doc.client.phone} onChange={(v) => setClient("phone", v)} />
        </div>
        <div className="row">
          <Text label="البريد" ltr value={doc.client.email} onChange={(v) => setClient("email", v)} />
          <Text label="المدينة" value={doc.client.city} onChange={(v) => setClient("city", v)} />
        </div>
      </div>

      {doc.type === "quote" && <IdeaCard doc={doc} setDoc={setDoc} ai={ai} packages={packages} addons={addons} siteFeatures={siteFeatures} />}
      <b>البنود والأسعار</b>
      {!(doc.sections || []).some((s) => (s.tags || []).includes(LOCAL_HOSTING_ADDON.id)) && (
        <button
          type="button"
          className="mini"
          onClick={() => {
            const sections = [...(doc.sections || []), localHostingSection()];
            const next = { ...doc, sections };
            setDoc(sections.every((s) => (s.tags || []).includes("annual-upfront")) ? { ...next, payments: paymentPlan(next) } : next);
          }}
        >
          أضف {LOCAL_HOSTING_ADDON.ar} ({formatPrice(LOCAL_HOSTING_ADDON.price)} ريال سنوياً)
        </button>
      )}
      <List
        items={doc.sections}
        onChange={(v) => set("sections", v)}
        addLabel="إضافة بند"
        title={(s, i) => `${i + 1}. ${s.title || "بند"} · ${money(s.price * (s.qty || 1))} ريال`}
        newItem={() => ({ title: "", desc: "", qty: 1, price: 0, note: "", features: [], tags: [] })}
        render={(s, setS) => (
          <>
            <Text label="اسم البند" value={s.title} onChange={(v) => setS("title", v)} />
            <Text label="وصف مختصر" value={s.desc} onChange={(v) => setS("desc", v)} />
            <div className="row">
              <label>
                السعر (ريال)
                <input type="number" min="0" value={s.price} onChange={(e) => setS("price", Number(e.target.value))} />
              </label>
              <label>
                الكمية
                <input type="number" min="1" value={s.qty || 1} onChange={(e) => setS("qty", Math.max(1, Number(e.target.value)))} />
              </label>
            </div>
            <Text label="ملاحظة قصيرة (مثل: اشتراك سنوي يُدفع مع الموقع)" value={s.note} onChange={(v) => setS("note", v)} />
            <Text label="المزايا (كل ميزة في سطر، تظهر كاملة في العرض والطباعة وPDF)" area rows={Math.min(24, Math.max(8, (s.features || []).length || 8))} value={toLines(s.features)} onChange={(v) => setS("features", fromLines(v))} />
            <Text label="شارات صغيرة (كل شارة في سطر، مثل مدى / Visa)" area rows={2} value={toLines(s.tags)} onChange={(v) => setS("tags", fromLines(v))} />
          </>
        )}
      />
      <div className="row">
        <label>
          خصم (إذا طلب العميل)
          <span style={{ display: "flex", gap: 6 }}>
            <input type="number" min="0" max={doc.discountType === "percent" ? 100 : undefined} value={doc.discount} onChange={(e) => set("discount", Number(e.target.value))} style={{ flex: 1 }} />
            <select value={doc.discountType || "amount"} onChange={(e) => set("discountType", e.target.value)} style={{ width: "auto" }}>
              <option value="amount">ريال</option>
              <option value="percent">%</option>
            </select>
          </span>
        </label>
        <label>
          ضريبة القيمة المضافة % (0 إذا غير مسجّل)
          <input type="number" min="0" max="100" value={doc.vatRate} onChange={(e) => set("vatRate", Number(e.target.value))} />
        </label>
      </div>
      <div className="note info">
        المجموع {money(t.subtotal)}{t.discount > 0 && ` − خصم ${doc.discountType === "percent" ? `${doc.discount}% ` : ""}${money(t.discount)}`}{t.vat > 0 && ` + ضريبة ${money(t.vat)}`} = <b style={{ color: "#d4a84b" }}>الإجمالي {money(t.total)} ريال</b>
      </div>
      {(doc.type === "quote" || doc.type === "contract") && <Payments doc={doc} setDoc={setDoc} />}
      {doc.type !== "proposal" && doc.type !== "invoice" && <PriceAdvisor doc={doc} setDoc={setDoc} />}
      <Text label="رسوم متكررة / تجديد (كل سطر منفصل)" area rows={2} value={toLines(doc.recurring)} onChange={(v) => set("recurring", fromLines(v))} />
      {doc.type !== "invoice" && (
        <Text label="الدعم الفني (كل نقطة في سطر، تظهر للعميل في قسم مستقل)" area rows={5} value={toLines(doc.support)} onChange={(v) => set("support", fromLines(v))} />
      )}
      <Text label="مدة التنفيذ" value={doc.duration} onChange={(v) => set("duration", v)} hint="مثال: التسليم سريع ويتوقف على تسليم المحتوى في وقته، بدون عدد أيام ثابت" />
      <Text label={doc.type === "contract" ? "بنود العقد (كل بند في سطر)" : "الشروط والملاحظات (كل شرط في سطر)"} area rows={8} value={toLines(doc.terms)} onChange={(v) => set("terms", fromLines(v))} hint={doc.type === "contract" ? "بند «حساب السداد المعتمد» بالآيبان يُضاف تلقائياً في آخر بنود العقد. ولو تبيه داخل بند معيّن اكتب {الآيبان} و{البنك} و{المستفيد} في نص البند." : "تقدر تكتب {الآيبان} و{البنك} و{المستفيد} داخل أي شرط فتُستبدل ببيانات حسابك."} />
      <button type="button" className="mini" style={{ justifySelf: "start" }} onClick={() => confirm("استبدال البنود الحالية بالبنود الافتراضية من الإعدادات؟") && set("terms", [...((doc.type === "contract" ? k.contractTerms : k.quoteTerms) || [])])}>
        استعادة البنود الافتراضية
      </button>

      <b>الملحق الفني (الخصائص والمواصفات)</b>
      <List
        items={doc.annex}
        onChange={(v) => set("annex", v)}
        addLabel="إضافة قسم للملحق"
        title={(a, i) => `${i + 1}. ${a.title || "قسم"}`}
        newItem={() => ({ title: "", intro: "", points: [] })}
        render={(a, setA) => (
          <>
            <Text label="عنوان القسم" value={a.title} onChange={(v) => setA("title", v)} />
            <Text label="وصف القسم" area rows={2} value={a.intro} onChange={(v) => setA("intro", v)} />
            <Text label="النقاط (كل نقطة في سطر، واكتب «العنوان: الوصف» ليظهر العنوان بخط عريض)" area rows={6} value={toLines(a.points)} onChange={(v) => setA("points", fromLines(v))} />
          </>
        )}
      />

      <b>المرفقات (PDF أو صور)</b>
      <List
        items={doc.attachments}
        onChange={(v) => set("attachments", v)}
        addLabel="إضافة مرفق"
        title={(a) => a.title || "مرفق"}
        newItem={() => ({ title: "", url: "" })}
        render={(a, setA) => (
          <>
            <Text label="اسم المرفق" value={a.title} onChange={(v) => setA("title", v)} />
            <Img label="الملف" file accept="application/pdf,image/*" value={a.url} onChange={(v) => setA("url", v)} />
          </>
        )}
      />

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button type="button" className="primary" onClick={onSave} disabled={saving}>{saving ? "جارٍ الحفظ..." : "حفظ الوثيقة"}</button>
        <button type="button" className="mini" onClick={onCancel}>إلغاء</button>
      </div>
    </div>
  );
}

function Docs({ k, saved = {}, setK, about, site, packages, addons, siteFeatures }) {
  const [items, setItems] = useState(null);
  const [starting, setStarting] = useState(false);
  const [info, setInfo] = useState({ db: true, ai: false });
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  // خيارات الاستيراد من PDF: نوع الوثيقة المطلوب + إضافة دعم فني بتواريخ
  const [imp, setImp] = useState({ as: "", support: false, start: today(), months: 12, price: "" });
  const [msg, setMsg] = useState("");
  const [q, setQ] = useState("");
  const importRef = useRef(null);
  // القوالب الجاهزة: من الخادم مع بيانات العميل الخاصة، وإلا القوالب كما هي
  const [templates, setTemplates] = useState(DOC_TEMPLATES);
  useEffect(() => {
    fetch("/api/docs/templates")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j?.items?.length && setTemplates(j.items))
      .catch(() => {});
  }, []);

  async function load() {
    const r = await fetch("/api/docs");
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setMsg(j.error || "تعذر التحميل");
    setItems(j.items);
    setInfo({ db: j.db, ai: j.ai });
  }
  useEffect(() => {
    load();
  }, []);

  async function save() {
    if (editing.type !== "proposal" && !editing.sections.length && !confirm("لا توجد بنود أسعار. حفظ الوثيقة مع ذلك؟")) return;
    const paid = (editing.payments || []).reduce((n, p) => n + (Number(p.amount) || 0), 0);
    if (editing.payments?.length && editing.type !== "invoice" && Math.round(paid) !== Math.round(docTotals(editing).total) && !confirm("مجموع الدفعات لا يساوي الإجمالي. حفظ الوثيقة مع ذلك؟")) return;
    setSaving(true);
    setMsg("");
    const r = await fetch("/api/docs", { method: editing.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    const j = await r.json().catch(() => ({}));
    setSaving(false);
    if (!r.ok) return setMsg(j.error || "تعذر الحفظ");
    setEditing(null);
    setMsg(`تم حفظ ${j.item.number} ✓`);
    load();
  }

  async function setStatus(d, status) {
    const r = await fetch("/api/docs", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: d.id, status, statusOnly: true }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) setMsg(j.error || "تعذر التحديث");
    load();
  }

  async function remove(d) {
    if (!confirm(`حذف ${d.number} نهائياً؟ سيتوقف رابطه عن العمل.`)) return;
    await fetch(`/api/docs?id=${encodeURIComponent(d.id)}`, { method: "DELETE" });
    load();
  }

  async function importPdf(e) {
    const files = [...(e.target.files || [])];
    e.target.value = "";
    if (!files.length) return;
    setImporting(true);
    setMsg("");
    try {
      const payload = await Promise.all(files.slice(0, 4).map(async (f) => ({ name: f.name, data: await readB64(f) })));
      const r = await fetch("/api/docs/import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ files: payload, as: imp.as }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "تعذر الاستيراد");
      const base = blankDoc(j.doc.type, k);
      let doc = {
        ...base,
        ...j.doc,
        number: j.doc.number || "",
        terms: j.doc.terms?.length ? j.doc.terms : base.terms,
        validDays: j.doc.validDays || base.validDays,
        status: "draft",
      };
      if (imp.support && imp.start) doc = withSupport(doc, imp);
      setEditing(doc);
      setMsg(`تمت قراءة الملف${imp.support ? " وأُضيف بند الدعم الفني بتواريخه" : ""}. راجع كل الحقول والأسعار قبل الحفظ.`);
    } catch (x) {
      setMsg(x.message);
    }
    setImporting(false);
  }

  const copyOf = (d, type) => {
    const { id, token, createdAt, updatedAt, acceptance, provider, ...rest } = d;
    const base = blankDoc(type, k);
    return {
      ...rest,
      type,
      number: "",
      date: today(),
      status: "draft",
      validDays: type === "quote" ? d.validDays || base.validDays : 0,
      ...(type !== d.type ? { ref: d.number, terms: d.payments?.length && type !== "invoice" ? withPaymentTerm(base.terms) : base.terms } : {}),
      ...(type === "invoice" ? { dueDate: base.dueDate, vatRate: 0, annex: [], support: [], payments: [] } : {}),
    };
  };

  // تم سداد الفاتورة: تُسجّل إيراداً في المحاسبة
  async function markPaid(d) {
    if (!confirm(`تأكيد استلام ${money(docTotals(d).total)} ريال للفاتورة ${d.number}؟ ستُسجّل إيراداً في المحاسبة بتاريخ اليوم.`)) return;
    const r = await fetch("/api/docs", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: d.id, markPaid: true, date: today() }) });
    const j = await r.json().catch(() => ({}));
    setMsg(r.ok ? `تم تسجيل دفع ${d.number} في المحاسبة ✓` : j.error || "تعذر التسجيل");
    load();
  }

  const link = (d) => `${site}/doc/${d.token}`;
  const wa = (d) => {
    let p = String(d.client?.phone || "").replace(/\D/g, "");
    if (p.startsWith("05")) p = "966" + p.slice(1);
    const text =
      d.type === "invoice"
        ? `السلام عليكم ${d.client?.name || ""}\nمرفق الفاتورة رقم ${d.number}${d.title ? ` (${d.title})` : ""} بمبلغ ${money(docTotals(d).total)} ريال${d.dueDate ? ` تستحق في ${d.dueDate}` : ""}:\n${link(d)}\nفيها بيانات الحساب البنكي للسداد وروابط التحقق.`
        : `السلام عليكم ${d.client?.name || ""}\nمرفق ${DOC_TYPES[d.type]} رقم ${d.number}${d.title ? ` (${d.title})` : ""}:\n${link(d)}\nيمكنك مراجعته والموافقة عليه من نفس الرابط، وفيه روابط التحقق من وثيقة العمل الحر وملكية النطاق.`;
    return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
  };
  const ibanOk = !k.iban || validIban(k.iban);
  const sk = (key) => (v) => setK(key, v);
  const list = (items || []).filter((d) => {
    const s = q.trim();
    return !s || [d.number, d.title, d.client?.name, d.client?.company, d.client?.phone].some((v) => String(v || "").includes(s));
  });

  return (
    <>
      {!info.db && <div className="note">قاعدة البيانات غير مربوطة، لذلك لا يمكن حفظ الوثائق.</div>}
      {(() => {
        // حالة الآيبان كما هو محفوظ فعلاً في الموقع (وليس ما في الخانة قبل الحفظ)
        const s = normalizeIban(saved.iban);
        const cert = /^(https?:\/\/|\/)/i.test(saved.ibanCert || "") ? saved.ibanCert : "";
        if (normalizeIban(k.iban) !== s || (k.ibanCert || "") !== (saved.ibanCert || "")) return <div className="note">عدّلت بيانات الحساب البنكي ولم تحفظها بعد. اضغط «حفظ التغييرات» أعلى الصفحة لتظهر في الوثائق.</div>;
        if (!s && !cert) return <div className="note">لا تظهر بيانات الحساب البنكي في العروض والعقود بعد. في مربع «بيانات تظهر في كل عرض سعر وعقد» أسفل الصفحة الصق رابط شهادة الآيبان (أو اكتب رقم الآيبان)، ثم اضغط «حفظ التغييرات».</div>;
        if (s && !validIban(s)) return <div className="note">الآيبان المحفوظ غير صحيح، راجعه في المربع أسفل الصفحة.</div>;
        return (
          <div className="note info">
            <span className="ok">✓ بيانات الحساب تظهر في كل العروض والعقود: </span>
            {s && <span dir="ltr">{`${s.slice(0, 2)}•• •••• ${s.slice(-4)}`}</span>}
            {s && cert && " · "}
            {cert && <a href={cert} target="_blank" rel="noopener" style={{ color: "#d4a84b" }}>شهادة الآيبان ↗</a>}
          </div>
        );
      })()}
      {msg && <div className="note info">{msg}</div>}

      {editing ? (
        <DocEditor doc={editing} setDoc={setEditing} k={k} items={items} ai={info.ai} packages={packages} addons={addons} siteFeatures={siteFeatures} onSave={save} onCancel={() => setEditing(null)} saving={saving} />
      ) : starting ? (
        <QuoteStarter
          k={k}
          packages={packages}
          addons={addons}
          siteFeatures={siteFeatures}
          ai={info.ai}
          onCancel={() => setStarting(false)}
          onDone={(doc, note) => {
            setStarting(false);
            setEditing(doc);
            setMsg(note || "راجع العرض ثم احفظه.");
          }}
        />
      ) : (
        <>
          <QuickIssue k={k} site={site} onIssued={() => load()} />
          <details className="qi-manual">
            <summary>إنشاء يدوي متقدم (عرض أو عقد أو فاتورة من الصفر، القوالب، الاستيراد من PDF)</summary>
            <div>
          <div className="adm-docs-h">
            <button type="button" className="gold" onClick={() => setStarting(true)}>+ عرض سعر جديد</button>
            <button type="button" className="gold" onClick={() => setEditing(blankDoc("contract", k))}>+ عقد جديد</button>
            <button type="button" className="gold" onClick={() => setEditing(blankDoc("invoice", k))}>+ فاتورة جديدة</button>
          </div>
          <ServicePackagePicker
            k={k}
            onPick={(doc) => {
              setEditing(doc);
              setMsg("راجع الوثيقة ثم احفظ. المواصفات من الباقة كما هي في الموقع.");
            }}
          />
          {templates.length > 0 && (
            <div className="adm-card">
              <b>قوالب جاهزة</b>
              <span className="adm-hint">يفتح القالب كمسودة جديدة ببيانات العميل جاهزة. راجعه ثم احفظ، والحساب البنكي يُضاف تلقائياً من الإعدادات.</span>
              <div className="acc-chips small">
                {templates.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className="mini"
                    onClick={() => {
                      setEditing({ ...blankDoc(t.doc.type, k), ...structuredClone(t.doc), number: "", date: today(), status: "draft" });
                      setMsg("راجع الوثيقة ثم احفظ.");
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="adm-card">
            <b>استيراد من PDF بالذكاء الاصطناعي</b>
            <span className="acc-lbl">حوّل الملف إلى:</span>
            <div className="acc-chips small">
              {[["", "تلقائي حسب الملف"], ["contract", "عقد"], ["quote", "عرض سعر"], ["proposal", "مقترح بدون أسعار"]].map(([v, l]) => (
                <button key={v} type="button" className={imp.as === v ? "on" : ""} onClick={() => setImp({ ...imp, as: v })}>{l}</button>
              ))}
            </div>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="checkbox" checked={imp.support} onChange={(e) => setImp({ ...imp, support: e.target.checked })} />
              إضافة دعم فني لمدة محددة
            </label>
            {imp.support && (
              <div className="row3">
                <label>من تاريخ<input type="date" value={imp.start} onChange={(e) => setImp({ ...imp, start: e.target.value })} /></label>
                <label>المدة (شهر)<input type="number" min="1" max="60" value={imp.months} onChange={(e) => setImp({ ...imp, months: e.target.value })} /></label>
                <label>السعر<input type="number" min="0" value={imp.price} onChange={(e) => setImp({ ...imp, price: e.target.value })} /></label>
              </div>
            )}
            <button type="button" className="primary" style={{ justifySelf: "start" }} disabled={!info.ai || importing} onClick={() => importRef.current?.click()} title={info.ai ? "" : "يتطلب ANTHROPIC_API_KEY في Vercel"}>
              {importing ? "جارٍ قراءة الملف... (حتى دقيقة)" : "اختيار ملف PDF"}
            </button>
            <input ref={importRef} type="file" accept="application/pdf" multiple hidden onChange={importPdf} />
          </div>
          <span className="adm-hint">
            {info.ai
              ? "ارفع ملف عرض السعر، ويمكنك اختيار ملف الخصائص معه (حتى 4 ملفات و3MB) فتُعبّأ البنود والأسعار والشروط والملحق تلقائياً لتراجعها."
              : "لتفعيل الاستيراد من PDF أضف المتغير ANTHROPIC_API_KEY في Vercel ثم أعد النشر."}
          </span>
            </div>
          </details>

          <Text label="بحث (رقم، عنوان، عميل، جوال)" value={q} onChange={setQ} />
          {items === null ? (
            <p>جارٍ التحميل...</p>
          ) : list.length === 0 ? (
            <p className="adm-hint">لا توجد وثائق بعد.</p>
          ) : (
            list.map((d) => (
              <div key={d.id} className="adm-card adm-inq">
                <div className="adm-inq-h">
                  <b>{d.number}</b>
                  <span className="adm-pill">{DOC_TYPES[d.type]}</span>
                  <span className={"adm-pill " + d.status}>{DOC_STATUS[d.status] || d.status}</span>
                  {d.type === "invoice" && d.status !== "cancelled" && (
                    <span className={"adm-pill " + (d.payment?.paid ? "accepted" : "new")}>{d.payment?.paid ? `مدفوعة ${d.payment.at || ""}` : `غير مدفوعة${d.dueDate ? ` · تستحق ${d.dueDate}` : ""}`}</span>
                  )}
                  <time>{d.date}</time>
                </div>
                <div>
                  <strong>{d.title || "بدون عنوان"}</strong>
                  {(d.client?.company || d.client?.name) && <span className="adm-hint"> · {d.client.company || d.client.name}</span>}
                  <span style={{ color: "#d4a84b", marginInlineStart: 10 }}>{money(docTotals(d).total)} ريال</span>
                </div>
                {d.acceptance && (
                  <span className="ok">
                    وافق {d.acceptance.name} في {new Date(d.acceptance.at).toLocaleString("ar-SA-u-nu-latn-ca-gregory", { dateStyle: "medium", timeStyle: "short" })}
                  </span>
                )}
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <a className="mini" href={link(d)} target="_blank" rel="noopener" style={{ color: "#d4a84b" }}>فتح ↗</a>
                  <button type="button" className="mini" onClick={() => navigator.clipboard.writeText(link(d)).then(() => setMsg("تم نسخ الرابط ✓"))}>نسخ الرابط</button>
                  {d.client?.phone && (
                    <a className="mini" href={wa(d)} target="_blank" rel="noopener" style={{ color: "#7dffb0" }} onClick={() => d.status === "draft" && setStatus(d, "sent")}>
                      إرسال للعميل واتساب
                    </a>
                  )}
                  {d.status !== "accepted" && d.status !== "cancelled" && !d.payment?.paid && (
                    <button type="button" className="mini" onClick={() => setEditing(structuredClone(d))}>تعديل</button>
                  )}
                  <button type="button" className="mini" onClick={() => setEditing(copyOf(d, d.type))}>نسخة جديدة</button>
                  {d.type === "quote" && d.pkg && d.status !== "cancelled" && (
                    <button
                      type="button"
                      className="mini"
                      style={{ color: "#d4a84b" }}
                      onClick={async () => {
                        try {
                          const c = await convertQuote(d, k);
                          setMsg(`تم إصدار العقد ${c.number} من العرض ${d.number} ✓`);
                          load();
                        } catch (e) {
                          setMsg(e.message);
                        }
                      }}
                    >
                      إصدار عقد بنقرة
                    </button>
                  )}
                  {d.type === "quote" && <button type="button" className="mini" onClick={() => setEditing(copyOf(d, "contract"))}>تحويل لعقد</button>}
                  {(d.type === "contract" || d.type === "quote") && (d.status === "accepted" || d.status === "sent") && (
                    <button type="button" className="mini" onClick={() => setEditing(copyOf(d, "invoice"))}>إصدار فاتورة</button>
                  )}
                  {d.type === "invoice" && !d.payment?.paid && d.status !== "cancelled" && (
                    <button type="button" className="mini" style={{ color: "#7dffb0" }} onClick={() => markPaid(d)}>تم الدفع</button>
                  )}
                  {d.status === "draft" && <button type="button" className="mini" onClick={() => setStatus(d, "sent")}>تعليم كمُرسل</button>}
                  {d.status !== "cancelled" && (
                    <button type="button" className="mini danger" onClick={() => confirm(`إلغاء ${d.number}؟ سيظهر للعميل أنه ملغي.`) && setStatus(d, "cancelled")}>إلغاء</button>
                  )}
                  {d.status !== "accepted" && !d.payment?.paid && <button type="button" className="mini danger" onClick={() => remove(d)}>حذف</button>}
                </div>
              </div>
            ))
          )}

          <div className="adm-card">
            <b>بيانات تظهر في كل عرض سعر وعقد (تُحفظ بزر «حفظ التغييرات» أعلى الصفحة)</b>
            <div className="note info">
              بيانات وثيقة العمل الحر (الرقم والصلاحية والصورة ورابط التحقق) تُؤخذ من تبويب «من أنا والترخيص». بعد موافقة العميل تُثبَّت هذه البيانات داخل وثيقته ولا تتغير بتعديلها هنا.
              {!about.certNumber && <span className="err"> رقم وثيقة العمل الحر فارغ.</span>}
            </div>
            <Text label="اسم مقدّم الخدمة (كما في وثيقة العمل الحر)" value={k.providerName} onChange={sk("providerName")} />
            <div className="row">
              <Text label="البنك" value={k.bankName} onChange={sk("bankName")} />
              <Text label="اسم المستفيد في الحساب" value={k.accountName} onChange={sk("accountName")} />
            </div>
            <Text
              label="رقم الآيبان"
              ltr
              value={k.iban}
              onChange={(v) => setK("iban", latinDigits(v).toUpperCase().replace(/[^A-Z0-9 ]/g, ""))}
              hint={k.iban ? (ibanOk ? "✓ آيبان سعودي صحيح" : "✗ الآيبان غير صحيح، تأكد من الأرقام (SA + 22 رقماً)") : "مثال: SA00 0000 0000 0000 0000 0000"}
            />
            <Img
              label="رابط شهادة الآيبان (الصق الرابط في الخانة، أو ارفع الملف). يكفي وحده بدون رقم الآيبان، ويُرفق تلقائياً مع كل عرض وعقد"
              file
              accept="application/pdf,image/*"
              value={k.ibanCert}
              // رابط بدون https:// (مثل drive.google.com/...) يُكمَّل تلقائياً
              onChange={(v) => setK("ibanCert", /^[\w-]+(\.[\w-]+)+\//.test(v.trim()) ? "https://" + v.trim() : v.trim())}
            />
            {k.ibanCert && !/^(https?:\/\/|\/)/i.test(k.ibanCert) && <span className="err">الرابط غير صحيح، يجب أن يبدأ بـ https://</span>}
            {/drive\.google\.com|docs\.google\.com/.test(k.ibanCert || "") && (
              <span className="adm-hint">رابط Google Drive: تأكد أن مشاركة الملف «أي شخص لديه الرابط» حتى يفتحه العميل.</span>
            )}
            {k.accountName && k.providerName && k.accountName.trim() !== k.providerName.trim() && (
              <span className="err">تنبيه: اسم المستفيد يختلف عن اسم مقدّم الخدمة، والتطابق بينهما من أهم ما يطمئن العميل.</span>
            )}
            <div className="adm-card">
              <b>إثبات ملكية النطاق</b>
              <Text label="جهة التسجيل" value={k.domainRegistrar} onChange={sk("domainRegistrar")} />
              <div className="row">
                <Text label="تاريخ التسجيل" ltr value={k.domainRegistered} onChange={sk("domainRegistered")} />
                <Text label="تاريخ الانتهاء" ltr value={k.domainExpiry} onChange={sk("domainExpiry")} />
              </div>
              <Img label="كتاب إثبات تسجيل النطاق (PDF)" file accept="application/pdf" value={k.domainProof} onChange={sk("domainProof")} />
              <Text label="رابط بحث WHOIS" ltr value={k.whoisUrl} onChange={sk("whoisUrl")} />
            </div>
            <div className="row">
              <label>
                صلاحية عرض السعر الافتراضية (أيام)
                <input type="number" min="0" value={k.validDays} onChange={(e) => setK("validDays", Number(e.target.value))} />
              </label>
              <label>
                ضريبة القيمة المضافة الافتراضية %
                <input type="number" min="0" max="100" value={k.vatRate} onChange={(e) => setK("vatRate", Number(e.target.value))} />
              </label>
            </div>
            <Text label="الشروط الافتراضية لعروض الأسعار (كل شرط في سطر)" area rows={6} value={toLines(k.quoteTerms)} onChange={(v) => setK("quoteTerms", fromLines(v))} />
            <Text label="البنود الافتراضية للعقود (كل بند في سطر)" area rows={10} value={toLines(k.contractTerms)} onChange={(v) => setK("contractTerms", fromLines(v))} hint="بند حساب السداد بالآيبان يُضاف تلقائياً لكل عقد، فلا تحتاج تكتبه هنا." />
            <span className="adm-hint">البنود الافتراضية نموذج عام؛ راجعها بما يناسب طبيعة عملك قبل استخدامها.</span>
          </div>
        </>
      )}
    </>
  );
}

/* ---------- page ---------- */
export default function Admin() {
  const [state, setState] = useState("loading"); // loading | login | ready
  const [data, setData] = useState(null);
  const [db, setDb] = useState(true);
  const [tab, setTabState] = useState("home");
  // عدد الأقسام المفتوحة في سجل المتصفح (لزر الرجوع في الجوال)
  const navDepth = useRef(0);
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [newCount, setNewCount] = useState(0);
  const [lateCount, setLateCount] = useState(0);
  const [blob, setBlob] = useState(true);
  const [storage, setStorage] = useState("redis");
  // آخر نسخة محفوظة في الموقع (لمعرفة هل توجد تعديلات لم تُحفظ)
  const [savedJson, setSavedJson] = useState("");
  const [draft, setDraft] = useState(null);
  const importRef = useRef(null);

  async function load() {
    const r = await fetch("/api/content");
    if (r.status === 401) return setState("login");
    const j = await r.json();
    setData(j.content);
    setDb(j.dbConnected);
    setStorage(j.storage || (j.dbConnected ? "redis" : null));
    const json = JSON.stringify(j.content);
    setSavedJson(json);
    const dr = readDraft();
    if (dr?.data && JSON.stringify(dr.data) !== json) setDraft(dr);
    else writeDraft(null);
    setState("ready");
    fetch("/api/upload")
      .then((x) => (x.ok ? x.json() : null))
      .then((x) => x && setBlob(x.blob))
      .catch(() => {});
    fetch("/api/inquiries")
      .then((x) => (x.ok ? x.json() : null))
      .then((x) => x && setNewCount(x.items.filter((i) => i.status === "new").length))
      .catch(() => {});
    fetch("/api/subscriptions")
      .then((x) => (x.ok ? x.json() : null))
      .then((x) => x && setLateCount(x.summary?.overdue || 0))
      .catch(() => {});
  }
  useEffect(() => {
    load();
  }, []);

  // القسم المفتوح يُحفظ في الرابط (#accounting) حتى يعمل زر الرجوع في الجوال ويبقى القسم بعد التحديث
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      setTabState(TAB_INFO[h] ? h : "home");
    };
    const onPop = () => {
      navDepth.current = location.hash ? Math.max(1, navDepth.current - 1) : 0;
      fromHash();
    };
    // فتح رابط فيه قسم مباشرة: تصير الرئيسية خلفه في السجل حتى يرجع لها زر الرجوع
    if (location.hash) {
      const h = location.hash;
      history.replaceState(null, "", location.pathname + location.search);
      history.pushState(null, "", h);
      navDepth.current = 1;
    }
    fromHash();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function setTab(k) {
    if (k === tab) return;
    history.pushState(null, "", k === "home" ? location.pathname + location.search : "#" + k);
    navDepth.current++;
    setTabState(k);
    window.scrollTo(0, 0);
  }
  function goHome() {
    if (navDepth.current > 0) return history.go(-navDepth.current);
    history.replaceState(null, "", location.pathname + location.search);
    setTabState("home");
    window.scrollTo(0, 0);
  }

  const dirty = !!data && !!savedJson && JSON.stringify(data) !== savedJson;

  // حفظ تلقائي على هذا الجهاز عند كل تعديل (لا يُكتب فوق مسودة سابقة لم يُقرَّر بشأنها بعد)
  useEffect(() => {
    if (state !== "ready" || draft) return;
    const t = setTimeout(() => writeDraft(dirty ? { data, at: Date.now() } : null), 400);
    return () => clearTimeout(t);
  }, [data, dirty, state, draft]);

  // تنبيه قبل إغلاق الصفحة إذا توجد تعديلات لم تُحفظ في الموقع
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function restoreDraft() {
    setData(draft.data);
    setDraft(null);
  }
  function discardDraft() {
    writeDraft(null);
    setDraft(null);
  }

  // نسخة احتياطية كملف على جهازك
  function exportBackup() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `hassandev-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
  async function importBackup(e) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (!j || typeof j !== "object" || !j.brand || !j.hero) throw new Error();
      if (!confirm("استبدال كل المحتوى في اللوحة بمحتوى الملف؟ لن يُنشر حتى تضغط «حفظ التغييرات».")) return;
      setData({ ...data, ...j, sizes: { ...DEFAULT_SIZES, ...j.sizes } });
      setMsg("");
    } catch {
      setMsg("الملف غير صالح، اختر ملف نسخة احتياطية من هذه اللوحة.");
    }
  }

  async function login(e) {
    e.preventDefault();
    setMsg("");
    const r = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) load();
    else setMsg((await r.json()).error || "خطأ");
  }
  async function logout() {
    await fetch("/api/login", { method: "DELETE" });
    setState("login");
  }
  async function save() {
    const RESERVED = ["admin", "api", "en", "security", "_next", "images", "icon.png", "robots.txt", "sitemap.xml", "favicon.ico", "admin552255"];
    const seen = new Set();
    for (const p of data.pages || []) {
      if (!p.slug) return setMsg(`الصفحة "${p.title || ""}" ليس لها رابط. اكتب رابطاً إنجليزياً مثل refund.`);
      if (RESERVED.includes(p.slug)) return setMsg(`الرابط "${p.slug}" محجوز، اختر رابطاً آخر.`);
      if (seen.has(p.slug)) return setMsg(`الرابط "${p.slug}" مكرر في أكثر من صفحة.`);
      seen.add(p.slug);
    }
    setSaving(true);
    setMsg("");
    const r = await fetch("/api/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    setMsg(r.ok ? "ok" : j.error || "تعذر الحفظ");
    if (r.ok) {
      setSavedJson(JSON.stringify(data));
      writeDraft(null);
      setDraft(null);
    }
    setSaving(false);
  }

  const u = (path) => (v) => setData((d) => setIn(d, path, v));
  const setSize = (k, v) => setData((d) => ({ ...d, sizes: { ...DEFAULT_SIZES, ...d.sizes, [k]: v } }));
  const resetSizes = (keys) =>
    setData((d) => ({ ...d, sizes: { ...DEFAULT_SIZES, ...d.sizes, ...Object.fromEntries(keys.map((k) => [k, DEFAULT_SIZES[k]])) } }));

  // استرجاع صورة قديمة من «الأرشيف ← سجل الصور» إلى خانتها
  function restoreImage(path, url) {
    try {
      const next = setIn(data, path, url);
      setData(next);
      alert("تم الاسترجاع. اضغط «حفظ التغييرات» لنشرها في الموقع.");
    } catch {
      alert("هذه الخانة لم تعد موجودة (ربما حُذفت). انسخ الرابط من زر «فتح» وضعه في الخانة التي تريدها.");
    }
  }

  function applyBrand() {
    if (!confirm("تطبيق هوية «المطوّر حسن» (الشعار والأيقونة والألوان والخطوط)؟ لن تُحفظ حتى تضغط «حفظ التغييرات».")) return;
    setData((d) => ({ ...d, theme: { ...BRAND_THEME }, brand: { ...d.brand, ...BRAND_ASSETS } }));
  }

  if (state === "loading") return <div className="adm"><p style={{ padding: 30 }}>جارٍ التحميل...</p></div>;

  if (state === "login")
    return (
      <div className="adm">
        <form className="adm-login" onSubmit={login}>
          <h1>لوحة التحكم</h1>
          <label>
            كلمة المرور
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
          </label>
          <button className="primary" type="submit">دخول</button>
          {msg && <span className="err">{msg}</span>}
        </form>
      </div>
    );

  const d = data;
  return (
    <div className="adm">
      <div className="adm-top">
        <strong>لوحة التحكم</strong>
        <a href="/" target="_blank" className="mini adm-desk" style={{ color: "#d4a84b" }}>عرض الموقع</a>
        <button className="mini adm-desk" onClick={logout}>خروج</button>
        <button className="primary" onClick={save} disabled={saving}>{saving ? "جارٍ الحفظ..." : "حفظ التغييرات"}</button>
        {msg === "ok" && !dirty && <span className="ok">تم الحفظ{storage === "file" ? " في الملف المحلي .data/content.json" : ""} ✓</span>}
        {msg && msg !== "ok" && <span className="err">{msg}</span>}
        {dirty && !saving && <span className="adm-hint">تعديلات لم تُنشر بعد (محفوظة مؤقتاً على هذا الجهاز)</span>}
        <span className="adm-top-tools adm-desk">
          <button className="mini" onClick={exportBackup} title="تنزيل كل المحتوى كملف على جهازك">تنزيل نسخة احتياطية</button>
          <button className="mini" onClick={() => importRef.current?.click()} title="استرجاع المحتوى من ملف نسخة احتياطية">استيراد نسخة</button>
        </span>
        <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={importBackup} />
        {tab !== "home" && (
          <div className="adm-crumb">
            <button type="button" onClick={goHome}>
              <AIcon name="back" size={18} />
              الأقسام
            </button>
            <b>
              <AIcon name={TAB_INFO[tab].icon} size={20} />
              {TAB_INFO[tab].label}
            </b>
          </div>
        )}
      </div>
      <div className="adm-tabs">
        {TABS.map(([k, l]) => (
          <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {l}
            {k === "inquiries" && newCount > 0 && <span className="count">{newCount}</span>}
            {k === "subs" && lateCount > 0 && <span className="count">{lateCount}</span>}
          </button>
        ))}
      </div>
      <div className="adm-body">
        {draft && (
          <div className="note">
            توجد تعديلات محفوظة على هذا الجهاز ولم تُنشر في الموقع
            {draft.at ? ` (${new Date(draft.at).toLocaleString("ar-SA-u-nu-latn", { dateStyle: "medium", timeStyle: "short" })})` : ""}.
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button type="button" className="mini" onClick={restoreDraft}>استعادتها</button>
              <button type="button" className="mini danger" onClick={discardDraft}>تجاهلها</button>
            </div>
          </div>
        )}

        {!db && (
          <div className="note">
            قاعدة البيانات غير مربوطة بعد، لذلك لن يُحفظ أي تعديل. من Vercel: Storage ← Create Database ← Upstash Redis، ثم اربطها بالمشروع وأعد النشر.
          </div>
        )}

        {storage === "file" && (
          <div className="note info">
            تعمل الآن على جهازك بدون Upstash، لذلك «حفظ التغييرات» يحفظ في الملف المحلي <span dir="ltr">.data/content.json</span> داخل مجلد المشروع.
          </div>
        )}

        {!blob && (
          <div className="note info">
            صور الموقع محفوظة في المشروع على GitHub وتعمل طبيعي. زر «اختيار ملف» للرفع من اللوحة غير مفعّل لأن Vercel Blob غير مربوط؛ لتفعيله أنشئ Blob بنوع <b>Public</b> واربطه بالمشروع ثم أعد النشر (العقود والفواتير لها مخزن ثانٍ بنوع Private، التفاصيل في «الدليل»). ويمكنك دائماً كتابة مسار صورة موجودة مثل /images/about-photo.jpg.
          </div>
        )}

        {tab === "home" && (
          <div className="adm-home">
            {GROUPS.map(([g, items]) => (
              <section key={g}>
                <h2>{g}</h2>
                <div className="adm-tiles">
                  {items.map(([k, l, ic]) => (
                    <button key={k} type="button" className={"adm-tile" + (k === "accounting" || k === "assistant" || k === "subs" ? " hl" : "")} onClick={() => setTab(k)}>
                      <AIcon name={ic} size={28} />
                      <span>{l}</span>
                      {k === "inquiries" && newCount > 0 && <span className="count">{newCount}</span>}
                      {k === "subs" && lateCount > 0 && <span className="count">{lateCount}</span>}
                    </button>
                  ))}
                </div>
              </section>
            ))}
            <section className="adm-mob">
              <h2>أدوات</h2>
              <div className="adm-tiles">
                <a className="adm-tile" href="/" target="_blank">
                  <AIcon name="external" size={28} />
                  <span>عرض الموقع</span>
                </a>
                <button type="button" className="adm-tile" onClick={exportBackup}>
                  <AIcon name="download" size={28} />
                  <span>تنزيل نسخة احتياطية</span>
                </button>
                <button type="button" className="adm-tile" onClick={() => importRef.current?.click()}>
                  <AIcon name="upload" size={28} />
                  <span>استيراد نسخة</span>
                </button>
                <button type="button" className="adm-tile" onClick={logout}>
                  <AIcon name="logout" size={28} />
                  <span>خروج</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {tab === "accounting" && <Accounting />}
        {tab === "assistant" && <Assistant onNavigate={(k) => setTab(k)} />}
        {tab === "ideas" && <Ideas onNavigate={(k) => setTab(k)} />}
        {tab === "projects" && <Projects />}
        {tab === "stores" && <Stores />}
        {tab === "discounts" && <Discounts />}
        {tab === "subs" && <Subscriptions onCount={setLateCount} />}
        {tab === "archive" && <Archive onRestore={restoreImage} />}
        {tab === "guide" && <Guide procedures={d.guide?.procedures || []} setProcedures={(v) => setData((x) => ({ ...x, guide: { ...x.guide, procedures: v } }))} />}

        {tab === "brand" && (
          <>
            <div className="note info">
              لإرجاع هوية «المطوّر حسن» الأصلية (الشعار الذهبي والكحلي والأيقونة والألوان والخطوط) بضغطة واحدة:
            </div>
            <button type="button" className="gold" onClick={applyBrand}>تطبيق هوية المطوّر حسن</button>
            <Text label="اسم الشركة / الموقع" value={d.brand.name} onChange={u(["brand", "name"])} />
            <Text label="سطر تحت الاسم (مثل Hassan Developer)" value={d.brand.tagline} onChange={u(["brand", "tagline"])} />
            <div className="adm-card">
              <b>الشعار في الأعلى (الهيدر)</b>
              <Img label="الوضع الليلي" value={d.brand.logo} onChange={u(["brand", "logo"])} presets={LOGOS} />
              <Img label="الوضع النهاري (اتركه فارغاً لاستخدام نفس الشعار)" value={d.brand.logoLight} onChange={u(["brand", "logoLight"])} presets={LOGOS} />
              <span className="adm-hint">إذا اخترت «الرمز بدون خلفية (نهاري)» لليلي، يُستبدل تلقائياً بنسخته ذات H الأبيض حتى لا يختفي.</span>
            </div>
            <div className="adm-card">
              <b>الشعار في الأسفل (الفوتر)</b>
              <Img label="الوضع الليلي (اتركه فارغاً لاستخدام شعار الهيدر)" value={d.brand.footerLogo} onChange={u(["brand", "footerLogo"])} presets={LOGOS} />
              <Img label="الوضع النهاري" value={d.brand.footerLogoLight} onChange={u(["brand", "footerLogoLight"])} presets={LOGOS} />
              <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input type="checkbox" checked={!!d.brand.footerShowName} onChange={(e) => u(["brand", "footerShowName"])(e.target.checked)} />
                إظهار اسم الموقع بجانب شعار الفوتر (أطفئه مع الشعار الكامل لأنه يحتوي الاسم)
              </label>
            </div>
            <button type="button" className="gold" onClick={() => setTab("sizes")}>حجم وخط الشعار والكتابة بجانبه ←</button>
            <Img label="أيقونة المتصفح Favicon (مربعة، SVG أو PNG)" value={d.brand.favicon} onChange={u(["brand", "favicon"])} />
            <Img label="أيقونة الجوال عند الإضافة للشاشة الرئيسية (PNG مربع)" value={d.brand.appleIcon} onChange={u(["brand", "appleIcon"])} />
            <Text label="نص الفوتر" value={d.footer.text} onChange={u(["footer", "text"])} />
          </>
        )}

        {tab === "sizes" && <Sizes d={d} set={setSize} reset={resetSizes} setTheme={(k, v) => u(["theme", k])(v)} />}

        {tab === "hero" && (
          <>
            <Text label="الشارة أعلى العنوان (مثل السعر)" value={d.hero.badge} onChange={u(["hero", "badge"])} />
            <Text label="العنوان الرئيسي" area value={d.hero.title} onChange={u(["hero", "title"])} />
            <Text label="النص التعريفي" area value={d.hero.subtitle} onChange={u(["hero", "subtitle"])} />
            <Img label="صورة الواجهة" value={d.hero.image} onChange={u(["hero", "image"])} />
            <div className="row">
              <Text label="نص الزر الرئيسي" value={d.hero.primaryButton} onChange={u(["hero", "primaryButton"])} />
              <Text label="نص الزر الثانوي" value={d.hero.secondaryButton} onChange={u(["hero", "secondaryButton"])} />
            </div>
          </>
        )}

        {tab === "packages" && (
          <List
            items={d.packages}
            onChange={u(["packages"])}
            addLabel="إضافة باقة"
            title={(p) => p.name || "باقة"}
            newItem={() => ({ label: "", icon: "", name: "باقة جديدة", pricePrefix: "", price: "0", unit: "ريال", desc: "", features: [], image: "", featured: false })}
            render={(p, set) => (
              <>
                <div className="row">
                  <Text label="اسم الباقة" value={p.name} onChange={(v) => set("name", v)} />
                  <Text label="عنوان صغير فوق الاسم (مثل: الباقة الأولى)" value={p.label} onChange={(v) => set("label", v)} />
                </div>
                <IconPick value={p.icon} onChange={(v) => set("icon", v)} />
                <div className="row">
                  <Text label="قبل السعر (مثل: يبدأ من)" value={p.pricePrefix} onChange={(v) => set("pricePrefix", v)} />
                  <Text label="السعر (بداية النطاق، مثل 2,000)" value={p.price} onChange={(v) => set("price", v)} />
                </div>
                <Text label="بعد السعر (ريال / ريال فأكثر)" value={p.unit} onChange={(v) => set("unit", v)} />
                <Text label="وصف" area value={p.desc} onChange={(v) => set("desc", v)} />
                <Text label="المزايا (كل ميزة في سطر)" area value={(p.features || []).join("\n")} onChange={(v) => set("features", v.split("\n").filter((x) => x.trim()))} />
                <Img label="صورة للباقة (اختياري)" value={p.image} onChange={(v) => set("image", v)} />
                <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={!!p.featured} onChange={(e) => set("featured", e.target.checked)} />
                  باقة مميزة (تظهر بعرض كامل)
                </label>
              </>
            )}
          />
        )}

        {tab === "security" && (
          <>
            <div className="note info">
              باقة الشركات الكبرى بالشراكة مع شركة الأمن السيبراني. تظهر في الصفحة الرئيسية بعد الباقات مباشرة، ولها رابط في القائمة.
              لا تستخدم شعار الشريك أو صوره قبل موافقته المكتوبة. ارفع الصور من هنا (شعار الشريك، صورة الغلاف، صورة لكل خدمة أو منصة).
            </div>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="checkbox" checked={d.security?.show !== false} onChange={(e) => u(["security", "show"])(e.target.checked)} />
              إظهار الباقة في الموقع
            </label>
            <button
              type="button"
              className="mini"
              onClick={() =>
                confirm("إرجاع كل محتوى الباقة (بالعربي والإنجليزي) إلى المحتوى المأخوذ من الملف التعريفي للشريك؟ لن يُنشر حتى تضغط «حفظ التغييرات».") &&
                setData((x) => ({ ...x, security: structuredClone(defaultContent.security), en: { ...x.en, security: structuredClone(defaultContent.en.security) } }))
              }
            >
              إرجاع المحتوى الافتراضي للباقة (من الملف التعريفي)
            </button>
            <div className="row">
              <Text label="اسم القسم في القائمة" value={d.security?.navLabel} onChange={u(["security", "navLabel"])} />
              <Text label="الشارة أعلى العنوان" value={d.security?.badge} onChange={u(["security", "badge"])} />
            </div>
            <Text label="العنوان (الكلمة بين { } تظهر بالذهبي)" value={d.security?.title} onChange={u(["security", "title"])} />
            <Text label="النص تحت العنوان" area rows={3} value={d.security?.subtitle} onChange={u(["security", "subtitle"])} />
            <Img label="صورة إعلان الشراكة (تظهر بعد بطاقة الشريك)" value={d.security?.announcement} onChange={u(["security", "announcement"])} />
            <Img label="صورة غلاف للباقة (تظهر فقط إذا لم توجد صورة إعلان الشراكة)" value={d.security?.image} onChange={u(["security", "image"])} />
            <div className="adm-card">
              <b>بطاقة الشريك</b>
              <div className="row">
                <Text label="اسم الشركة الشريكة" ltr value={d.security?.partner?.name} onChange={u(["security", "partner", "name"])} />
                <Text label="الدولة والمدينة" value={d.security?.partner?.country} onChange={u(["security", "partner", "country"])} />
              </div>
              <Text label="جملة الشراكة (الكلمة بين { } تظهر بالذهبي)" value={d.security?.partner?.headline} onChange={u(["security", "partner", "headline"])} hint="مثال: الشريك الرسمي لشركة {Security Professionals Group} في المملكة العربية السعودية" />
              <Text label="موقع الشريك (يظهر زر لزيارته، اتركه فارغاً لإخفائه)" ltr value={d.security?.partner?.url} onChange={u(["security", "partner", "url"])} />
              <Img label="الملف التعريفي للشريك (PDF، يظهر زر تحميل)" accept="application/pdf" file value={d.security?.partner?.profile} onChange={u(["security", "partner", "profile"])} />
              <Img label="شعار الشريك (PNG أو SVG بخلفية شفافة)" value={d.security?.partner?.logo} onChange={u(["security", "partner", "logo"])} />
              <Text label="نبذة الشراكة" area rows={3} value={d.security?.partner?.text} onChange={u(["security", "partner", "text"])} />
            </div>
            <div className="adm-card">
              <b>الخدمات</b>
              <List
                items={d.security?.services || []}
                onChange={u(["security", "services"])}
                addLabel="إضافة خدمة"
                title={(x) => x.title || "خدمة"}
                newItem={() => ({ icon: "shield", title: "", desc: "", points: [], image: "", url: "" })}
                render={(x, set) => (
                  <>
                    <IconPick value={x.icon} onChange={(v) => set("icon", v)} />
                    <Text label="العنوان" value={x.title} onChange={(v) => set("title", v)} />
                    <Text label="الوصف" area rows={2} value={x.desc} onChange={(v) => set("desc", v)} />
                    <Text label="النقاط (كل نقطة في سطر)" area value={lines(x.points)} onChange={(v) => set("points", splitLines(v))} />
                    <Img label="صورة الخدمة (اختياري)" value={x.image} onChange={(v) => set("image", v)} />
                    <Text label="رابط التفاصيل (اختياري، يظهر «التفاصيل ↗»)" ltr value={x.url} onChange={(v) => set("url", v)} hint="مثل صفحة الخدمة في موقع الشريك. اتركه فارغاً لإخفاء الرابط، وزر «اطلب هذه الخدمة» يظهر دائماً ويفتح واتساب." />
                  </>
                )}
              />
            </div>
            <div className="adm-card">
              <b>منصات وحلول الشريك</b>
              <Text label="العنوان" value={d.security?.solutionsTitle} onChange={u(["security", "solutionsTitle"])} />
              <List
                items={d.security?.solutions || []}
                onChange={u(["security", "solutions"])}
                addLabel="إضافة منصة"
                title={(x) => x.name || "منصة"}
                newItem={() => ({ name: "", desc: "", image: "", url: "" })}
                render={(x, set) => (
                  <>
                    <Text label="اسم المنصة" ltr value={x.name} onChange={(v) => set("name", v)} />
                    <Text label="الوصف" value={x.desc} onChange={(v) => set("desc", v)} />
                    <Img label="صورة (اختياري)" value={x.image} onChange={(v) => set("image", v)} />
                    <Text label="رابط التفاصيل (اختياري، يظهر «التفاصيل ↗»)" ltr value={x.url} onChange={(v) => set("url", v)} hint="مثل صفحة المنصة في موقع الشريك. اتركه فارغاً لإخفاء الرابط." />
                  </>
                )}
              />
            </div>
            <div className="adm-card">
              <b>الأطر والقطاعات</b>
              <Text label="عنوان الأطر والأنظمة" value={d.security?.frameworksTitle} onChange={u(["security", "frameworksTitle"])} />
              <Text label="الأطر والأنظمة (كل واحد في سطر، مثل NCA ECC)" ltr area value={lines(d.security?.frameworks)} onChange={(v) => u(["security", "frameworks"])(splitLines(v))} />
              <Text label="عنوان الشهادات" value={d.security?.credentialsTitle} onChange={u(["security", "credentialsTitle"])} />
              <Text label="شهادات الفريق (كل شهادة في سطر، مثل CISSP)" ltr area value={lines(d.security?.credentials)} onChange={(v) => u(["security", "credentials"])(splitLines(v))} />
              <Text label="عنوان القطاعات" value={d.security?.sectorsTitle} onChange={u(["security", "sectorsTitle"])} />
              <Text label="القطاعات المستهدفة (كل قطاع في سطر)" area value={lines(d.security?.sectors)} onChange={(v) => u(["security", "sectors"])(splitLines(v))} />
            </div>
            <div className="adm-card">
              <b>خطوات العمل</b>
              <Text label="العنوان" value={d.security?.stepsTitle} onChange={u(["security", "stepsTitle"])} />
              <List
                items={d.security?.steps || []}
                onChange={u(["security", "steps"])}
                addLabel="إضافة خطوة"
                title={(x, i) => `${i + 1}. ${x.title || "خطوة"}`}
                newItem={() => ({ title: "", desc: "" })}
                render={(x, set) => (
                  <>
                    <Text label="العنوان" value={x.title} onChange={(v) => set("title", v)} />
                    <Text label="الوصف" area rows={2} value={x.desc} onChange={(v) => set("desc", v)} />
                  </>
                )}
              />
            </div>
            <div className="adm-card">
              <b>الأسئلة الشائعة (تظهر في القسم، ولجوجل في صفحة /security)</b>
              <Text label="العنوان" value={d.security?.faqTitle} onChange={u(["security", "faqTitle"])} />
              <List
                items={d.security?.faq || []}
                onChange={u(["security", "faq"])}
                addLabel="إضافة سؤال"
                title={(x) => x.q || "سؤال"}
                newItem={() => ({ q: "", a: "" })}
                render={(x, set) => (
                  <>
                    <Text label="السؤال" value={x.q} onChange={(v) => set("q", v)} />
                    <Text label="الجواب" area rows={3} value={x.a} onChange={(v) => set("a", v)} />
                  </>
                )}
              />
            </div>
            <div className="adm-card">
              <b>صور إضافية للباقة</b>
              <List
                items={d.security?.gallery || []}
                onChange={u(["security", "gallery"])}
                addLabel="إضافة صورة"
                title={(g) => g.caption || "صورة"}
                newItem={() => ({ src: "", caption: "" })}
                render={(g, set) => (
                  <>
                    <Img label="الصورة" value={g.src} onChange={(v) => set("src", v)} />
                    <Text label="التعليق" value={g.caption} onChange={(v) => set("caption", v)} />
                  </>
                )}
              />
            </div>
            <div className="adm-card">
              <b>السعر والزر</b>
              <div className="row">
                <Text label="كلمة فوق السعر" value={d.security?.priceLabel} onChange={u(["security", "priceLabel"])} />
                <Text label="السعر (مثل: حسب نطاق العمل، أو يبدأ من 25,000 ريال)" value={d.security?.price} onChange={u(["security", "price"])} />
              </div>
              <Text label="جملة بجانب السعر" value={d.security?.priceNote} onChange={u(["security", "priceNote"])} />
              <Text label="نص الزر (يفتح واتساب)" value={d.security?.button} onChange={u(["security", "button"])} />
            </div>
            <div className="adm-card">
              <b>جوجل والمشاركة (صفحة <span dir="ltr">/security</span>)</b>
              <span className="adm-hint">
                للباقة صفحة مستقلة على <a href="/security" target="_blank" dir="ltr">hassandev.sa/security</a> (والإنجليزية <span dir="ltr">/en/security</span>).
                شارك هذا الرابط في تويتر وواتساب، فتظهر معه الصورة والعنوان والوصف أدناه بدل بيانات الصفحة الرئيسية.
              </span>
              <Text label="عنوان الصفحة في جوجل وعند المشاركة" value={d.security?.seoTitle} onChange={u(["security", "seoTitle"])} hint="اتركه فارغاً لاستخدام عنوان الباقة." />
              <Text label="الوصف في جوجل وعند المشاركة" area rows={3} value={d.security?.seoDescription} onChange={u(["security", "seoDescription"])} hint="يُفضّل بين 120 و160 حرفاً." />
              <Img label="صورة المشاركة (يفضّل 1200×675 أو 1200×630)" value={d.security?.ogImage} onChange={u(["security", "ogImage"])} />
            </div>
          </>
        )}

        {tab === "english" && <English d={d} setEn={(k, v) => setData((x) => ({ ...x, en: { ...x.en, [k]: v } }))} />}

        {tab === "addons" && (
          <List
            items={d.addons}
            onChange={u(["addons"])}
            addLabel="إضافة خدمة"
            title={(a) => a.title || "إضافة"}
            newItem={() => ({ icon: "", title: "إضافة جديدة", desc: "", price: "" })}
            render={(a, set) => (
              <>
                <IconPick value={a.icon} onChange={(v) => set("icon", v)} />
                <Text label="العنوان" value={a.title} onChange={(v) => set("title", v)} />
                <Text label="الوصف" value={a.desc} onChange={(v) => set("desc", v)} />
                <Text label="السعر (مع الوحدة)" value={a.price} onChange={(v) => set("price", v)} />
              </>
            )}
          />
        )}

        {tab === "features" && (
          <List
            items={d.features}
            onChange={u(["features"])}
            addLabel="إضافة ميزة"
            title={(f) => f.title || "ميزة"}
            newItem={() => ({ icon: "star", title: "ميزة جديدة", desc: "" })}
            render={(f, set) => (
              <>
                <IconPick value={f.icon} onChange={(v) => set("icon", v)} />
                <Text label="العنوان" value={f.title} onChange={(v) => set("title", v)} />
                <Text label="الوصف" area value={f.desc} onChange={(v) => set("desc", v)} />
              </>
            )}
          />
        )}

        {tab === "gallery" && (
          <List
            items={d.gallery}
            onChange={u(["gallery"])}
            addLabel="إضافة صورة"
            title={(g) => g.caption || "صورة"}
            newItem={() => ({ src: "", caption: "" })}
            render={(g, set) => (
              <>
                <Img label="الصورة" value={g.src} onChange={(v) => set("src", v)} />
                <Text label="التعليق" value={g.caption} onChange={(v) => set("caption", v)} />
              </>
            )}
          />
        )}

        {tab === "video" && (
          <>
            <Text label="رابط يوتيوب أو رابط فيديو مباشر" ltr value={d.video.url} onChange={u(["video", "url"])} hint="اتركه فارغاً لإخفاء قسم الفيديو." />
            <Img label="أو ارفع فيديو" isVideo accept="video/*" value={d.video.url} onChange={u(["video", "url"])} />
          </>
        )}

        {tab === "contact" && (
          <>
            <Text label="رقم الجوال (للعرض)" ltr value={d.contact.phone} onChange={u(["contact", "phone"])} />
            <Text label="رقم واتساب بالصيغة الدولية بدون + (مثال: 966555916989)" ltr value={d.contact.whatsapp} onChange={u(["contact", "whatsapp"])} />
            <Text label="نص التواصل" value={d.contact.availability} onChange={u(["contact", "availability"])} />
            <Text label="رسالة واتساب الجاهزة" area value={d.contact.message} onChange={u(["contact", "message"])} />
          </>
        )}

        {tab === "titles" && (
          <>
            <div className="note info">
              ضع أي كلمة بين أقواس {"{ }"} لتظهر باللون الذهبي، مثال: إضافات {"{اختيارية}"}. يعمل أيضاً في العنوان الرئيسي للواجهة.
            </div>
            {[
              ["packages", "عنوان الباقات"],
              ["packagesSub", "وصف الباقات"],
              ["addons", "عنوان الإضافات"],
              ["addonsSub", "وصف الإضافات"],
              ["features", "عنوان المميزات"],
              ["gallery", "عنوان العروض"],
              ["video", "عنوان الفيديو"],
              ["contact", "عنوان التواصل"],
            ].map(([k, l]) => <Text key={k} label={l} value={d.titles[k]} onChange={u(["titles", k])} />)}
          </>
        )}

        {tab === "theme" && (
          <>
            <button type="button" className="gold" onClick={applyBrand}>إرجاع ألوان وخطوط هوية المطوّر حسن</button>
            <b>ألوان الوضع الليلي</b>
            <div className="row">
              {COLOR_FIELDS.map(([k, l]) => (
                <label key={k}>
                  {l}
                  <input type="color" value={d.theme[k] || BRAND_THEME[k]} onChange={(e) => u(["theme", k])(e.target.value)} />
                </label>
              ))}
            </div>
            <div className="row">
              <FontPick label="خط العناوين" value={d.theme.headingFont} onChange={u(["theme", "headingFont"])} />
              <FontPick label="خط النصوص" value={d.theme.bodyFont} onChange={u(["theme", "bodyFont"])} />
            </div>
            <label>
              الوضع الافتراضي للزائر (يستطيع تغييره بزر الشمس/القمر أعلى الموقع)
              <select value={d.theme.mode || "auto"} onChange={(e) => u(["theme", "mode"])(e.target.value)}>
                <option value="auto">تلقائي حسب جهاز الزائر</option>
                <option value="dark">ليلي دائماً</option>
                <option value="light">نهاري دائماً</option>
              </select>
            </label>
            <div className="adm-card">
              <b>ألوان الوضع النهاري</b>
              <div className="row">
                {COLOR_FIELDS.map(([k, l]) => (
                  <label key={k}>
                    {l}
                    <input
                      type="color"
                      value={d.theme.light?.[k] || BRAND_THEME.light[k]}
                      onChange={(e) => setData((x) => ({ ...x, theme: { ...x.theme, light: { ...BRAND_THEME.light, ...x.theme.light, [k]: e.target.value } } }))}
                    />
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === "about" && (
          <>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="checkbox" checked={d.about.show !== false} onChange={(e) => u(["about", "show"])(e.target.checked)} />
              إظهار قسم «من أنا» في الموقع
            </label>
            <div className="row">
              <Text label="عنوان القسم (الكلمة بين { } تظهر بالذهبي)" value={d.about.title} onChange={u(["about", "title"])} />
              <Text label="الاسم" value={d.about.name} onChange={u(["about", "name"])} />
            </div>
            <Text label="المسمى / التخصص" value={d.about.role} onChange={u(["about", "role"])} />
            <Img label="صورتك الشخصية (مربعة)" value={d.about.photo} onChange={u(["about", "photo"])} />
            <Text label="نبذة عنك (كل فقرة في سطر)" area rows={5} value={d.about.bio} onChange={u(["about", "bio"])} />
            <Text
              label="نقاط مميزة (كل نقطة في سطر)"
              area
              value={(d.about.highlights || []).join("\n")}
              onChange={(v) => u(["about", "highlights"])(v.split("\n").filter((x) => x.trim()))}
            />
            <div className="adm-card">
              <b>وثيقة العمل الحر</b>
              <div className="note">انتبه: لا ترفع صورة الوثيقة ورقم الهوية الوطنية ظاهر فيها. الصورة الحالية مخفي فيها رقم الهوية.</div>
              <Text label="عنوان الوثيقة" value={d.about.certTitle} onChange={u(["about", "certTitle"])} />
              <Text label="وصف الوثيقة" area value={d.about.certText} onChange={u(["about", "certText"])} />
              <div className="row">
                <Text label="رقم الوثيقة" ltr value={d.about.certNumber} onChange={u(["about", "certNumber"])} />
                <Text label="تاريخ الانتهاء" value={d.about.certExpiry} onChange={u(["about", "certExpiry"])} />
              </div>
              <Text label="رابط التحقق من الوثيقة (اختياري، الرابط الذي يفتحه الباركود)" ltr value={d.about.verifyUrl} onChange={u(["about", "verifyUrl"])} />
              <Img label="صورة شهادة العمل الحر" value={d.about.certImage} onChange={u(["about", "certImage"])} />
              <Img label="بطاقة العمل الحر (تظهر تحت الشهادة)" value={d.about.badgeImage} onChange={u(["about", "badgeImage"])} />
              <Text
                label="ملف PDF للبطاقة (زر تحميل تحت البطاقة)"
                ltr
                value={d.about.badgePdf}
                onChange={u(["about", "badgePdf"])}
                hint="الملف الحالي: /images/freelance-badge.pdf. اتركه فارغاً لإخفاء الزر."
              />
            </div>
            <div className="adm-card">
              <b>قسم «عقود موثّقة وعروض أسعار رسمية» في الصفحة الرئيسية</b>
              <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input type="checkbox" checked={d.trust?.show !== false} onChange={(e) => u(["trust", "show"])(e.target.checked)} />
                إظهار القسم (يظهر بعد «ماذا ستحصل عليه» وقبل «من أنا»)
              </label>
              <Text label="العنوان (الكلمة بين { } تظهر بالذهبي)" value={d.trust?.title} onChange={u(["trust", "title"])} />
              <Text label="النص تحت العنوان" area rows={2} value={d.trust?.subtitle} onChange={u(["trust", "subtitle"])} />
              <List
                items={d.trust?.points || []}
                onChange={u(["trust", "points"])}
                addLabel="إضافة نقطة"
                title={(p) => p.title || "نقطة"}
                newItem={() => ({ icon: "shield", title: "", desc: "" })}
                render={(p, set) => (
                  <>
                    <IconPick value={p.icon} onChange={(v) => set("icon", v)} />
                    <Text label="العنوان" value={p.title} onChange={(v) => set("title", v)} />
                    <Text label="الوصف" area rows={2} value={p.desc} onChange={(v) => set("desc", v)} />
                  </>
                )}
              />
              <Text label="جملة قبل الزر" value={d.trust?.note} onChange={u(["trust", "note"])} />
              <Text label="نص الزر (يفتح واتساب، اتركه فارغاً لإخفائه)" value={d.trust?.button} onChange={u(["trust", "button"])} />
            </div>
          </>
        )}

        {tab === "docs" && (
          <Docs
            k={d.contracts || {}}
            saved={(() => {
              try {
                return JSON.parse(savedJson || "{}").contracts || {};
              } catch {
                return {};
              }
            })()}
            setK={(key, v) => setData((x) => ({ ...x, contracts: { ...x.contracts, [key]: v } }))}
            about={d.about || {}}
            site={siteUrl(d)}
            packages={d.packages}
            addons={d.addons}
            siteFeatures={d.features}
          />
        )}

        {tab === "inquiries" && <Inquiries form={d.form} setForm={(k, v) => u(["form", k])(v)} onCount={setNewCount} />}

        {tab === "seo" && (
          <>
            <div className="note info">
              الموقع عربي على الرابط الأساسي، ونسخته الإنجليزية على /en (عنوانها ووصفها في «النسخة الإنجليزية»)، وجوجل يربط النسختين ببعض تلقائياً. خريطة الموقع وملف robots يُبنيان تلقائياً على الرابط المعتمد أدناه:
              {" "}<span dir="ltr">/sitemap.xml</span> و <span dir="ltr">/robots.txt</span>
            </div>
            <Text label="الرابط المعتمد للموقع" ltr value={d.seo.siteUrl} onChange={u(["seo", "siteUrl"])} hint={`مثال: ${SITE_URL}`} />
            <Text label="عنوان الصفحة في جوجل" value={d.seo.title} onChange={u(["seo", "title"])} />
            <Text label="وصف الصفحة في جوجل" area value={d.seo.description} onChange={u(["seo", "description"])} />
            <Text
              label="كلمات البحث (مفصولة بفاصلة، اكتب الأشكال المختلفة للكلمة)"
              area
              rows={3}
              value={d.seo.keywords}
              onChange={u(["seo", "keywords"])}
              hint="مثل: أمن سيبراني, الأمن السيبراني, امن سيبراني. جوجل يعتمد أكثر على العنوان والوصف ونصوص الصفحة، وBing يستفيد من هذه الكلمات."
            />
            <Img label="صورة المشاركة (تظهر عند مشاركة الرابط في واتساب وتويتر، يفضّل 1200×630)" value={d.seo.ogImage} onChange={u(["seo", "ogImage"])} />
          </>
        )}

        {tab === "social" && (
          <>
            <div className="note info">
              اكتب الرابط كاملاً أو اسم الحساب فقط (مثل @hassandev). اترك الحقل فارغاً لإخفاء الأيقونة. تظهر الأيقونات في قسم التواصل وأسفل الموقع، ويُستخدم حساب X في بطاقات تويتر عند مشاركة الرابط.
            </div>
            {SOCIALS.map(([k, l]) => (
              <Text key={k} label={l} ltr value={d.social?.[k]} onChange={u(["social", k])} />
            ))}
          </>
        )}

        {tab === "pages" && (
          <>
            <div className="adm-card">
              <b>الفوتر (أسفل الموقع)</b>
              <Text label="نص حقوق النشر" value={d.footer.text} onChange={u(["footer", "text"])} />
              <Text label="المدينة (اتركها فارغة لإخفائها)" value={d.footer.city} onChange={u(["footer", "city"])} />
            </div>
            <div className="note info">
              كل صفحة تضيفها تفتح على رابط الموقع مباشرة (مثال: الرابط refund يفتح hassandev.sa/refund) وتُضاف تلقائياً لخريطة الموقع. اختر أين تظهر: الفوتر أو الهيدر أو الاثنين. في النص: سطر يبدأ بـ # يصير عنوان فرعي، وسطر يبدأ بـ - يصير نقطة.
            </div>
            <List
              items={d.pages}
              onChange={u(["pages"])}
              addLabel="إضافة صفحة"
              title={(p) => p.title || "صفحة"}
              newItem={() => ({ slug: "", title: "صفحة جديدة", subtitle: "", body: "", contactLabel: "", showInHeader: false, showInFooter: true, published: true })}
              render={(p, set) => (
                <>
                  <Text label="عنوان الصفحة" value={p.title} onChange={(v) => set("title", v)} />
                  <Text
                    label="الرابط (إنجليزي صغير وأرقام وشرطة فقط)"
                    ltr
                    value={p.slug}
                    onChange={(v) => set("slug", v.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                    hint={p.slug ? "الرابط: /" + p.slug : "مثال: refund"}
                  />
                  <Text label="عنوان فرعي (اختياري)" value={p.subtitle} onChange={(v) => set("subtitle", v)} />
                  <Text label="النص (كل فقرة في سطر)" area rows={8} value={p.body} onChange={(v) => set("body", v)} />
                  <Text label="جملة التواصل (اتركها فارغة لإخفاء رقم الجوال)" value={p.contactLabel} onChange={(v) => set("contactLabel", v)} />
                  <details className="adm-card">
                    <summary><b>النسخة الإنجليزية {p.slug ? <span dir="ltr">(/en/{p.slug})</span> : null}</b></summary>
                    <span className="adm-hint">أي خانة فارغة يظهر مكانها النص العربي.</span>
                    {[
                      ["title", "Title"],
                      ["subtitle", "Subtitle"],
                      ["body", "Text (# heading, - bullet)", true],
                      ["contactLabel", "Contact line"],
                    ].map(([k, l, area]) => (
                      <Text key={k} label={l} ltr area={area} rows={area ? 8 : undefined} value={p.en?.[k]} onChange={(v) => set("en", { ...(p.en || {}), [k]: v })} />
                    ))}
                  </details>
                  <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input type="checkbox" checked={p.published !== false} onChange={(e) => set("published", e.target.checked)} />
                    الصفحة منشورة
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input type="checkbox" checked={!!p.showInFooter} onChange={(e) => set("showInFooter", e.target.checked)} />
                    تظهر في الفوتر (أسفل الموقع)
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input type="checkbox" checked={!!p.showInHeader} onChange={(e) => set("showInHeader", e.target.checked)} />
                    تظهر في الهيدر (أعلى الموقع)
                  </label>
                </>
              )}
            />
          </>
        )}

        {tab === "tracking" && (
          <>
            <div className="note info">
              الصق المعرّفات فقط (وليس الكود كامل). اترك الحقل فارغاً لتعطيل الأداة. بعد الحفظ تُفعَّل الأدوات على الموقع، ويُسجَّل إرسال نموذج الاستفسار ونقرات واتساب والاتصال كتحويلات.
            </div>
            <Text label="Google Analytics 4 (Measurement ID مثل G-XXXXXXXXXX)" ltr value={d.tracking.ga4} onChange={u(["tracking", "ga4"])} />
            <Text label="Google Ads (Conversion ID مثل AW-1234567890)" ltr value={d.tracking.googleAds} onChange={u(["tracking", "googleAds"])} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              <Text label="تصنيف تحويل: نموذج الاستفسار" ltr value={d.tracking.googleAdsFormLabel} onChange={u(["tracking", "googleAdsFormLabel"])} hint="الأهم. فعّل له «التحويلات المحسّنة» في Google Ads." />
              <Text label="تصنيف تحويل: نقرة واتساب" ltr value={d.tracking.googleAdsLabel} onChange={u(["tracking", "googleAdsLabel"])} />
              <Text label="تصنيف تحويل: نقرة اتصال" ltr value={d.tracking.googleAdsCallLabel} onChange={u(["tracking", "googleAdsCallLabel"])} />
            </div>
            <span className="adm-hint">التصنيف (Label) هو الجزء بعد الشرطة المائلة في send_to، مثل AW-1234567890/<b>AbC-D_efG</b>. أنشئ في Google Ads إجراء تحويل مستقلاً لكل واحد من نوع «موقع إلكتروني» ثم انسخ تصنيفه هنا.</span>
            <Text label="Google Search Console (قيمة content من وسم التحقق فقط)" ltr value={d.tracking.searchConsole} onChange={u(["tracking", "searchConsole"])} hint="إذا تحققت عبر سجل DNS فلا تحتاجه." />
            <Text label="Snapchat Pixel ID" ltr value={d.tracking.snap} onChange={u(["tracking", "snap"])} />
            <Text label="TikTok Pixel ID" ltr value={d.tracking.tiktok} onChange={u(["tracking", "tiktok"])} />
            <div className="row">
              <Text label="X (Twitter) Pixel ID" ltr value={d.tracking.xPixel} onChange={u(["tracking", "xPixel"])} />
              <Text label="X Event ID للتحويل (مثل tw-rjzxq-xxxxx)" ltr value={d.tracking.xEventId} onChange={u(["tracking", "xEventId"])} />
            </div>
            <XTokenField />
          </>
        )}
      </div>
    </div>
  );
}
