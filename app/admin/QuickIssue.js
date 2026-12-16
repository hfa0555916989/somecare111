"use client";
// الإصدار السريع: باقة ← نوع الوثيقة ← بيانات العميل ← «إصدار». كل البنود والمواصفات والدفعات والشروط من الباقة نفسها.
import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, INTRO_ADDONS, LOCAL_HOSTING_ADDON, SERVICE_PACKAGES, formatPrice, isAnnualPlan, isYearly, packageBySlug } from "@/lib/service-packages";
import { buildPackageDoc, contractFromQuote, packageDocSummary } from "@/lib/package-docs";

const EMPTY = { name: "", company: "", phone: "", email: "", city: "", address: "", idNumber: "", project: "" };
const money = (n) => Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });

export function waIssueLink(d, link) {
  let p = String(d.client?.phone || "").replace(/\D/g, "");
  if (p.startsWith("00")) p = p.slice(2);
  if (p.startsWith("05")) p = "966" + p.slice(1);
  const kind = d.type === "contract" ? "العقد" : "عرض السعر";
  const text = `السلام عليكم ${d.client?.name || ""}\nمرفق ${kind} رقم ${d.number}${d.title ? ` (${d.title})` : ""}:\n${link}\nيمكنك مراجعته والموافقة عليه من نفس الرابط.`;
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
}

export async function issueDoc(doc) {
  const r = await fetch("/api/docs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(doc) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "تعذر الإصدار");
  return j.item;
}

// زر «تحويل لعقد» بنقرة واحدة لعرض سعر مبني من باقة
export async function convertQuote(q, k) {
  const doc = contractFromQuote(q, { vatRate: Number(k?.vatRate) || 0 });
  if (!doc) throw new Error("هذا العرض غير مبني من باقة");
  return issueDoc(doc);
}

function IssuedResult({ item, site, k, onNew, onIssued }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const link = `${site}/doc/${item.token}`;
  return (
    <div className="qi-done" id="qi-done">
      <span className="qi-ok">✓ تم الإصدار</span>
      <b className="qi-num" dir="ltr">{item.number}</b>
      <p>{item.type === "contract" ? "عقد" : "عرض سعر"}: {item.title}{item.client?.name ? ` · ${item.client.name}` : ""}</p>
      <div className="qi-actions">
        <a className="qi-btn" href={link} target="_blank" rel="noopener">فتح / طباعة PDF</a>
        <button type="button" className="qi-btn ghost" onClick={() => navigator.clipboard.writeText(link).then(() => setMsg("تم نسخ الرابط ✓"))}>نسخ الرابط</button>
        <a className="qi-btn wa" href={waIssueLink(item, link)} target="_blank" rel="noopener">إرسال عبر واتساب</a>
        {item.type === "quote" && (
          <button
            type="button"
            className="qi-btn ghost"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setMsg("");
              try {
                const c = await convertQuote(item, k);
                onIssued(c);
              } catch (e) {
                setMsg(e.message);
              }
              setBusy(false);
            }}
          >
            {busy ? "جارٍ الإصدار..." : "تحويل لعقد بنفس البيانات"}
          </button>
        )}
      </div>
      <span className="adm-hint" dir="ltr">{link}</span>
      <span className="adm-hint">زر واتساب يفتح المحادثة برسالة جاهزة فقط، ولا يُرسل شيئاً تلقائياً.</span>
      {msg && <span className="adm-hint">{msg}</span>}
      <button type="button" className="mini" onClick={onNew}>إصدار وثيقة جديدة</button>
    </div>
  );
}

export default function QuickIssue({ k = {}, site, onIssued }) {
  const [slug, setSlug] = useState("");
  const [type, setType] = useState("quote");
  const [client, setClient] = useState(EMPTY);
  const [discount, setDiscount] = useState({ value: "", type: "amount" });
  const [notes, setNotes] = useState("");
  const [custom, setCustom] = useState(["", "", ""]);
  const [addon, setAddon] = useState(false);
  const [extras, setExtras] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [issued, setIssued] = useState(null);
  const p = packageBySlug(slug);
  // خصومات لوحة التحكم الفعّالة: تدخل في سعر الوثيقة الجديدة فقط
  const [discounts, setDiscounts] = useState(null);
  useEffect(() => {
    fetch("/api/discounts").then((r) => (r.ok ? r.json() : null)).then((j) => j && setDiscounts(j.discounts)).catch(() => {});
  }, []);

  const doc = useMemo(
    () =>
      p
        ? buildPackageDoc({
            type, slug, client, notes, customFeatures: custom, addon, extras,
            discount: discount.value, discountType: discount.type,
            validDays: Number(k.validDays) || 15, vatRate: Number(k.vatRate) || 0, discounts,
          })
        : null,
    [p, type, slug, client, notes, custom, addon, extras, discount, k.validDays, k.vatRate, discounts]
  );
  const sum = doc ? packageDocSummary(doc) : null;
  const set = (key) => (e) => setClient({ ...client, [key]: e.target.value });

  async function issue() {
    if (!client.name.trim() && !client.company.trim()) return setErr("اكتب اسم العميل أو الجهة");
    setBusy(true);
    setErr("");
    try {
      const item = await issueDoc(doc);
      setIssued(item);
      onIssued?.(item);
    } catch (e) {
      setErr(e.message);
    }
    setBusy(false);
  }

  if (issued)
    return (
      <div className="adm-card qi">
        <IssuedResult
          item={issued}
          site={site}
          k={k}
          onIssued={(c) => {
            setIssued(c);
            onIssued?.(c);
          }}
          onNew={() => {
            setIssued(null);
            setClient(EMPTY);
            setNotes("");
            setDiscount({ value: "", type: "amount" });
            setCustom(["", "", ""]);
            setAddon(false);
            setExtras([]);
          }}
        />
      </div>
    );

  return (
    <div className="adm-card qi" id="quick-issue">
      <div className="qi-head">
        <b>إصدار عرض سعر أو عقد من باقة</b>
        <span className="adm-hint">اختر الباقة واكتب بيانات العميل فقط. السعر والمواصفات والدفعات والتعديلات والدعم والشروط تُكتب تلقائياً من الباقة.</span>
      </div>

      <section className="qi-step" id="qi-step-1">
        <h4><span>1</span> اختر الباقة</h4>
        {CATEGORIES.map((c) => (
          <div key={c.id} className="qi-group">
            <span className="qi-cat">{c.ar}</span>
            <div className="qi-pkgs">
              {SERVICE_PACKAGES.filter((x) => x.cat === c.id).map((x) => (
                <button key={x.slug} type="button" className={"qi-pkg" + (slug === x.slug ? " on" : "")} onClick={() => { setSlug(x.slug); setAddon(false); setExtras([]); }}>
                  <b>{x.ar}</b>
                  <span className="qi-price">{formatPrice(x.price)} <small>{isYearly(x) ? "ريال سنوياً" : "ريال"}</small></span>
                  <small>{isYearly(x) ? x.response[0] : `التسليم: ${x.delivery[0]}`}</small>
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      {p && (
        <>
          <section className="qi-step" id="qi-step-2">
            <h4><span>2</span> نوع الوثيقة</h4>
            <div className="qi-toggle">
              {[["quote", "عرض سعر"], ["contract", "عقد شامل"]].map(([v, l]) => (
                <button key={v} type="button" className={type === v ? "on" : ""} onClick={() => setType(v)}>{l}</button>
              ))}
            </div>
          </section>

          <div className="qi-cols" id="qi-step-3">
            <section className="qi-step">
              <h4><span>3</span> بيانات العميل</h4>
              <div className="qi-form">
                <label>اسم العميل *<input value={client.name} onChange={set("name")} /></label>
                <label>الجهة / الشركة<input value={client.company} onChange={set("company")} /></label>
                <label>الجوال<input dir="ltr" inputMode="tel" value={client.phone} onChange={set("phone")} placeholder="05xxxxxxxx" /></label>
                <label>البريد<input dir="ltr" type="email" value={client.email} onChange={set("email")} /></label>
                <label>المدينة<input value={client.city} onChange={set("city")} /></label>
                <label>العنوان<input value={client.address} onChange={set("address")} /></label>
                <label>رقم الهوية أو السجل (اختياري)<input dir="ltr" value={client.idNumber} onChange={set("idNumber")} /></label>
                <label>{p.cat === "store" || (isYearly(p) && !isAnnualPlan(p)) ? "اسم المتجر" : "اسم المشروع"}<input value={client.project} onChange={set("project")} /></label>
                {p.included &&
                  INTRO_ADDONS.filter((a) => a.price != null).map((a) => (
                    <label key={a.id} className="qi-wide">
                      <input type="checkbox" checked={extras.includes(a.id)} onChange={(e) => setExtras(e.target.checked ? [...extras, a.id] : extras.filter((x) => x !== a.id))} /> خدمة إضافية: {a.ar} — {formatPrice(a.price)} ريال
                    </label>
                  ))}
                {isAnnualPlan(p) && (
                  <label className="qi-wide">
                    <input type="checkbox" checked={addon} onChange={(e) => setAddon(e.target.checked)} /> {LOCAL_HOSTING_ADDON.ar} — {formatPrice(LOCAL_HOSTING_ADDON.price)} ريال سنوياً
                  </label>
                )}
                <label>
                  خصم (اختياري)
                  <span className="qi-disc">
                    <input type="number" min="0" value={discount.value} onChange={(e) => setDiscount({ ...discount, value: e.target.value })} />
                    <select value={discount.type} onChange={(e) => setDiscount({ ...discount, type: e.target.value })}>
                      <option value="amount">ريال</option>
                      <option value="percent">%</option>
                    </select>
                  </span>
                </label>
                <label className="qi-wide">ملاحظات (اختياري، تظهر كبند في الوثيقة)<textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
                {p.customFeatures > 0 &&
                  custom.slice(0, p.customFeatures).map((v, i) => (
                    <label key={i} className="qi-wide">
                      الميزة الخاصة {i + 1} (تُكتب بالاسم في الوثيقة)
                      <input value={v} onChange={(e) => setCustom(custom.map((y, j) => (j === i ? e.target.value : y)))} />
                    </label>
                  ))}
              </div>
            </section>

            {sum && (
              <aside className="qi-preview" id="qi-preview">
                <h4>معاينة {type === "contract" ? "العقد" : "عرض السعر"}</h4>
                <p className="qi-title">{sum.title}</p>
                <dl>
                  <div><dt>السعر</dt><dd>{money(sum.price)} ريال{sum.yearly ? " سنوياً" : ""}{isAnnualPlan(p) ? "، بلا خيار شهري" : ""}</dd></div>
                  {doc.sections.filter((s) => (s.tags || []).includes(LOCAL_HOSTING_ADDON.id)).map((s) => (
                    <div key={s.title}><dt>إضافة</dt><dd>{s.title}: {money(s.price)} ريال سنوياً</dd></div>
                  ))}
                  {doc.sections.filter((s) => (s.tags || []).some((t) => String(t).startsWith("addon:"))).map((s) => (
                    <div key={s.title}><dt>إضافة</dt><dd>{s.title.replace(/^خدمة إضافية: /, "")}: {money(s.price)} ريال</dd></div>
                  ))}
                  {Number(doc.discount) > 0 && sum.total !== sum.price && <div><dt>بعد الخصم</dt><dd>{money(sum.total)} ريال</dd></div>}
                  {doc.sections.length > 1 && !(Number(doc.discount) > 0) && <div><dt>الإجمالي</dt><dd>{money(sum.total)} ريال{sum.yearly ? " سنوياً" : ""}</dd></div>}
                  <div><dt>{sum.yearly ? "مدة الباقة" : "مدة التنفيذ"}</dt><dd>{sum.delivery}</dd></div>
                  {sum.response && <div><dt>سرعة الرد</dt><dd>{sum.response}</dd></div>}
                  {sum.revisions && <div><dt>التعديلات</dt><dd>{sum.revisions}</dd></div>}
                  {type === "quote" && <div><dt>صلاحية العرض</dt><dd>{doc.validDays} يوماً</dd></div>}
                </dl>
                <b className="qi-sub">الدفعات</b>
                <ul>{sum.payments.map((x, i) => <li key={i}>{x.title}: <b>{money(x.amount)}</b> ريال، {x.when}</li>)}</ul>
                <b className="qi-sub">مشمول</b>
                <ul>{sum.included.map((x) => <li key={x}>{x}</li>)}</ul>
                <b className="qi-sub">غير مشمول</b>
                <ul>{sum.notIncluded.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="adm-hint">
                  {type === "contract"
                    ? `العقد فيه ${sum.termsCount} بنداً: الموضوع والمخرجات والمدة والدفعات والتعديلات والدعم والإيقاف عند التأخر والضمان والملكية والسرية والإنهاء والقانون السعودي والتوقيعات، مع ملحق المواصفات الكاملة.`
                    : `العرض فيه المواصفات الكاملة والسعر وصلاحية العرض وشروط الدفع ورابط صفحة الباقة.`}{" "}
                  <a href={sum.path} target="_blank" rel="noopener">صفحة الباقة ↗</a>
                </p>
              </aside>
            )}
          </div>

          {err && <span className="err">{err}</span>}
          <button type="button" className="qi-issue" disabled={busy || !doc} onClick={issue}>
            {busy ? "جارٍ الإصدار..." : `إصدار ${type === "contract" ? "العقد" : "عرض السعر"}`}
          </button>
        </>
      )}
    </div>
  );
}
