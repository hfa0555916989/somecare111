"use client";
import { useEffect, useMemo, useState } from "react";
import { percentPrice, validateDiscountItem } from "@/lib/discounts";

const money = (n) => Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
const blankItem = () => ({ on: false, mode: "percent", price: 0, percent: 80, endDate: "", label: "" });

// تبويب «الخصومات»: مفتاح عام، وخصم لكل باقة (سعر أو نسبة)، وتاريخ انتهاء وشارة اختيارية، ونصوص الأشرطة.
export default function Discounts() {
  const [data, setData] = useState(null);
  const [pkgs, setPkgs] = useState([]);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [bulk, setBulk] = useState("80");
  const [serverErrors, setServerErrors] = useState({});

  useEffect(() => {
    fetch("/api/discounts")
      .then((r) => r.json())
      .then((j) => {
        if (!j.discounts) return setErr(j.error || "تعذر التحميل");
        setData(j.discounts);
        setPkgs(j.packages || []);
      })
      .catch(() => setErr("تعذر التحميل"));
  }, []);

  const sellable = useMemo(() => pkgs.filter((p) => !/^support-/.test(p.slug)), [pkgs]);
  const support = useMemo(() => pkgs.filter((p) => /^support-/.test(p.slug)), [pkgs]);

  if (err && !data) return <div className="adm-card"><b>الخصومات</b><div className="note warn">{err}</div></div>;
  if (!data) return <div className="adm-card"><b>الخصومات</b><span className="adm-hint">جاري التحميل…</span></div>;

  const item = (slug) => ({ ...blankItem(), ...(data.items?.[slug] || {}) });
  const setItem = (slug, patch) => {
    setMsg("");
    setData((d) => ({ ...d, items: { ...d.items, [slug]: { ...blankItem(), ...(d.items?.[slug] || {}), ...patch } } }));
  };
  const set = (patch) => {
    setMsg("");
    setData((d) => ({ ...d, ...patch }));
  };
  const finalPrice = (it, list) => (it.mode === "percent" ? percentPrice(list, it.percent) : Math.round(Number(it.price) || 0));

  const errors = {};
  for (const p of sellable) {
    const e = validateDiscountItem(item(p.slug), p.price);
    if (e) errors[p.slug] = e;
  }

  function applyAll() {
    const pc = Math.round(Number(bulk));
    if (!(pc >= 1 && pc <= 99)) return setMsg("اكتب نسبة بين 1 و99");
    const items = { ...data.items };
    for (const p of sellable) items[p.slug] = { ...blankItem(), ...(items[p.slug] || {}), on: true, mode: "percent", percent: pc, label: `خصم ${pc}%` };
    setData((d) => ({ ...d, items }));
    setMsg(`تم تحديد نسبة ${pc}% لكل الباقات (بدون باقات الدعم). اضغط «حفظ» لتطبيقها.`);
  }

  async function save() {
    setBusy(true);
    setMsg("");
    setServerErrors({});
    try {
      const r = await fetch("/api/discounts", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ discounts: data }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setServerErrors(j.errors || {});
        setMsg(j.error || "تعذر الحفظ");
      } else {
        setData(j.discounts);
        setMsg("✓ تم الحفظ، والتغيير ظاهر على الموقع الآن");
      }
    } catch {
      setMsg("تعذر الحفظ");
    }
    setBusy(false);
  }

  const activeCount = sellable.filter((p) => item(p.slug).on && !errors[p.slug]).length;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="adm-card disc-adm">
      <b>الخصومات على الباقات</b>
      <span className="adm-hint">
        السعر الأصلي يظهر مشطوباً وتحته السعر بعد الخصم في الرئيسية وصفحة الباقات وصفحة كل باقة وعروض الأسعار والعقود الجديدة. العروض المحفوظة سابقاً لا تتغير. إذا كان سعر عرض ديسمبر للموقع التعريفي الأساسي أقل فيظهر هو، وإلا يظهر الأقل.
      </span>

      <label className="disc-switch">
        <input type="checkbox" checked={!!data.enabled} onChange={(e) => set({ enabled: e.target.checked })} />
        <span>تفعيل الخصومات (المفتاح العام){data.enabled ? " ✓ مفعّل" : " — متوقف"}</span>
      </label>

      <div className="disc-texts">
        <label>
          نص شريط الرئيسية
          <input type="text" value={data.bannerText} onChange={(e) => set({ bannerText: e.target.value })} />
        </label>
        <label>
          نص زر التواصل داخل الشريط (يجب أن يكون جزءاً من النص أعلاه)
          <input type="text" value={data.bannerCta} onChange={(e) => set({ bannerCta: e.target.value })} />
        </label>
        <label>
          نص شريط صفحات المتاجر
          <input type="text" value={data.storeStripText} onChange={(e) => set({ storeStripText: e.target.value })} />
        </label>
        <span className="adm-hint">الشريطان يظهران فقط والمفتاح العام مفعّل وفيه خصم فعّال على الأقل. الإنجليزية لها نص ثابت.</span>
      </div>

      <div className="disc-bulk">
        <span>تطبيق نسبة على كل الباقات:</span>
        <input type="text" inputMode="numeric" dir="ltr" value={bulk} onChange={(e) => setBulk(e.target.value.replace(/\D/g, ""))} aria-label="النسبة" />
        <span>%</span>
        <button type="button" onClick={applyAll}>تحديد الكل</button>
      </div>

      <div className="disc-list">
        {sellable.map((p) => {
          const it = item(p.slug);
          const fp = finalPrice(it, p.price);
          const e = errors[p.slug] || serverErrors[p.slug];
          return (
            <div key={p.slug} className={"disc-row" + (it.on ? " on" : "")}>
              <label className="disc-head">
                <input type="checkbox" checked={!!it.on} onChange={(ev) => setItem(p.slug, { on: ev.target.checked })} />
                <b>{p.title}</b>
                <span className="disc-code" dir="ltr">{p.slug}</span>
              </label>
              <div className="disc-price">
                السعر الأصلي <b>{money(p.price)}</b>
                {it.on && !e && <> ← بعد الخصم <b className="disc-new">{money(fp)}</b> ريال ({Math.round(((p.price - fp) / p.price) * 100)}%)</>}
              </div>
              {it.on && (
                <div className="disc-fields">
                  <label>
                    طريقة الخصم
                    <select value={it.mode} onChange={(ev) => setItem(p.slug, { mode: ev.target.value })}>
                      <option value="percent">نسبة %</option>
                      <option value="price">سعر بعد الخصم</option>
                    </select>
                  </label>
                  {it.mode === "percent" ? (
                    <label>
                      النسبة %
                      <input type="text" inputMode="numeric" dir="ltr" value={it.percent || ""} onChange={(ev) => setItem(p.slug, { percent: Number(ev.target.value.replace(/\D/g, "")) })} />
                    </label>
                  ) : (
                    <label>
                      السعر بعد الخصم (ريال)
                      <input type="text" inputMode="numeric" dir="ltr" value={it.price || ""} onChange={(ev) => setItem(p.slug, { price: Number(ev.target.value.replace(/\D/g, "")) })} />
                    </label>
                  )}
                  <label>
                    تاريخ الانتهاء (اختياري)
                    <input type="date" dir="ltr" value={it.endDate || ""} onChange={(ev) => setItem(p.slug, { endDate: ev.target.value })} />
                  </label>
                  <label>
                    الشارة (اختياري)
                    <input type="text" value={it.label || ""} placeholder={`خصم ${Math.round(((p.price - fp) / p.price) * 100) || ""}%`} onChange={(ev) => setItem(p.slug, { label: ev.target.value })} />
                  </label>
                </div>
              )}
              {it.on && e && <div className="note warn">{e}</div>}
            </div>
          );
        })}
      </div>

      {support.length > 0 && (
        <div className="note info">
          باقات الدعم الفني مستثناة من الخصومات دائماً: {support.map((p) => `${p.title} (${money(p.price)})`).join("، ")}.
        </div>
      )}

      <div className="disc-actions">
        <button type="button" className="primary" disabled={busy || hasErrors} onClick={save}>{busy ? "جاري الحفظ…" : "حفظ الخصومات"}</button>
        <span className="adm-hint">{activeCount} باقة عليها خصم{data.enabled ? "" : " (والمفتاح العام متوقف)"}</span>
      </div>
      {msg && <div className={"note " + (msg.startsWith("✓") ? "info" : "warn")}>{msg}</div>}
    </div>
  );
}
