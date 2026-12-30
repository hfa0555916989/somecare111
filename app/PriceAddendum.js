// بطاقة الأسعار الحالية: الباقة الواحدة الكاملة للموقع التعريفي، والخدمات الإضافية منفصلة.
import AllPackagesButton from "./AllPackagesButton";
import { SERVICE_PACKAGES } from "@/lib/service-packages";

const NOTES = {
  "website-arabic": ["موقع عربي مع SEO، لوحة تحكم، استضافة ودومين مجانيين لأول سنة.", "Arabic website with SEO, dashboard, free hosting and domain for the first year."],
  "website-business": ["عربي وإنجليزي، نموذج تواصل وخرائط.", "Arabic and English, contact form and maps."],
  "website-professional": ["تصميم مخصص عربي وإنجليزي، لوحة تحكم كاملة للمحتوى والهوية، مقالات، SEO وإحصائيات الزوار، استضافة ودومين مجانيان لأول سنة، 3 تعديلات.", "Custom Arabic and English design, full content and identity dashboard, articles, SEO and visitor statistics, free hosting and domain for the first year, 3 revisions."],
  "website-integrated": ["بريد داخلي، صلاحيات موظفين، دعم فني سنة.", "Internal email, staff permissions, one year of support."],
  "website-official-pro": ["موقع رسمي عربي وإنجليزي، حتى 6 صفحات، لوحة تحكم، إيميل رسمي واحد وSEO أساسي.", "Official Arabic and English website, up to 6 pages, dashboard, 1 official email and basic SEO."],
  "website-premium": ["كل ما في الاحترافية، حتى 12 صفحة، حتى 5 إيميلات، SEO متقدم وخرائط قوقل، ونموذج طلب وكتابة محتوى.", "Everything in Professional, up to 12 pages, up to 5 emails, advanced SEO and Google Maps, a request form and content writing."],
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
