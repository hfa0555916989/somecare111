// بطاقة الأسعار الحالية: باقتا الموقع التعريفي فقط، والخدمات الإضافية منفصلة.
import AllPackagesButton from "./AllPackagesButton";

const ROWS = {
  ar: [
    { label: "الباقة الأساسية للشركات", price: "2,300 ريال", note: "موقع رسمي عربي وإنجليزي، لوحة تحكم، استضافة مجانية." },
    { label: "الباقة الاحترافية للشركات", price: "9,900 ريال", note: "تصميم مخصص، SEO، دعم فني سنة، 3 تعديلات." },
    { label: "باقة الشركات الشاملة", price: "65,900 ريال", note: "موقع مخصص بالكامل، 3 تعديلات، بريد رسمي، استضافة محلية ونطاق سعودي (.sa)." },
  ],
  en: [
    { label: "Basic company package", price: "2,300 SAR", note: "Official Arabic and English website, dashboard, free hosting." },
    { label: "Professional company package", price: "9,900 SAR", note: "Custom design, SEO, one year of support, 3 revisions." },
    { label: "Comprehensive company package", price: "65,900 SAR", note: "Fully custom site, 3 revisions, official email, local hosting and a Saudi (.sa) domain." },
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
