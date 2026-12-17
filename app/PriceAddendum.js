// بطاقة الأسعار الحالية: باقتا الموقع التعريفي فقط، والخدمات الإضافية منفصلة.
import AllPackagesButton from "./AllPackagesButton";

const ROWS = {
  ar: [
    { label: "موقع تعريفي عربي وإنجليزي", price: "2,300 ريال", note: "استضافة مجانية، دعم فني سنة مجاني، ضبط SEO، لوحة تحكم، و3 تعديلات بعد التسليم." },
    { label: "غير مشمول", price: "البريد الرسمي · الاستضافة المحلية · الدومين", note: "المحتوى والهوية: جزئي فقط." },
  ],
  en: [
    { label: "Arabic + English introductory website", price: "2,300 SAR", note: "Free hosting, one year of free technical support, SEO setup, a dashboard and 3 revisions after delivery." },
    { label: "Not included", price: "Official email · Local hosting · Domain", note: "Content and identity: partial only." },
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
