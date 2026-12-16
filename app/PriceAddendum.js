// بطاقة الأسعار الحالية: باقتا الموقع التعريفي فقط، والخدمات الإضافية منفصلة.
import AllPackagesButton from "./AllPackagesButton";

const ROWS = {
  ar: [
    { label: "موقع تعريفي عربي فقط", price: "16,900 ريال", note: "استضافة عالمية مجانية، و3 تعديلات بعد التسليم." },
    { label: "موقع تعريفي عربي وإنجليزي", price: "27,900 ريال", note: "استضافة عالمية مجانية، و3 تعديلات بعد التسليم." },
    { label: "خدمات إضافية منفصلة", price: "بريد رسمي 12,000 · استضافة محلية ودومين سعودي 12,000 · لوحة تحكم 14,000 ريال", note: "المحتوى والهوية: جزئي فقط." },
  ],
  en: [
    { label: "Arabic-only introductory website", price: "16,900 SAR", note: "Free global hosting and 3 revisions after delivery." },
    { label: "Arabic + English introductory website", price: "27,900 SAR", note: "Free global hosting and 3 revisions after delivery." },
    { label: "Separate add-ons", price: "Official email 12,000 · Local hosting and Saudi domain 12,000 · Dashboard 14,000 SAR", note: "Content and identity: partial only." },
  ],
};

export default function PriceAddendum({ lang = "ar" }) {
  const en = lang === "en";
  const rows = en ? ROWS.en : ROWS.ar;
  const title = en ? "Current prices" : "الأسعار الحالية";
  return (
    <section className="offer-band" id="current-offer" aria-labelledby="current-offer-title">
      <div className="offer-card">
        <h2 id="current-offer-title">{title}</h2>
        <ul className="offer-rows">
          {rows.map((row) => (
            <li key={row.label}>
              <span className="offer-label">{row.label}</span>
              <strong>{row.price}</strong>
              <p>{row.note}</p>
            </li>
          ))}
        </ul>
        <p className="offer-policy">{en ? "Specialists in introductory websites — a website that truly reflects your identity." : "متخصصون في المواقع التعريفية — موقعك يعكس هويتك جيداً."}</p>
        <AllPackagesButton lang={en ? "en" : "ar"} />
      </div>
    </section>
  );
}
