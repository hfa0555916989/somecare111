// بطاقة الأسعار الحالية: باقات الموقع التعريفي الخمس، والخدمات الإضافية منفصلة.
import AllPackagesButton from "./AllPackagesButton";
import { SERVICE_PACKAGES } from "@/lib/service-packages";

const NOTES = {
  "website-arabic": ["موقع عربي، لوحة تحكم، استضافة مجانية.", "Arabic website, dashboard, free hosting."],
  "website-business": ["عربي وإنجليزي، SEO، نموذج تواصل وخرائط.", "Arabic and English, SEO, contact form and maps."],
  "website-professional": ["تصميم مخصص، دعم فني سنة، 3 تعديلات.", "Custom design, one year of support, 3 revisions."],
  "website-integrated": ["بريد رسمي، استضافة محلية ونطاق سعودي (.sa).", "Official email, local hosting and a Saudi (.sa) domain."],
  "website-comprehensive": ["خصائص متقدمة، تصميم من الصفر، 20 تعديلاً على التصميم.", "Advanced features, a design from scratch, 20 design revisions."],
};
const row = (p, en) => ({ label: p.title[en ? 1 : 0], price: p.price.toLocaleString("en-US") + (en ? " SAR" : " ريال"), note: NOTES[p.slug][en ? 1 : 0] });
const ROWS = { ar: SERVICE_PACKAGES.map((p) => row(p, false)), en: SERVICE_PACKAGES.map((p) => row(p, true)) };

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
