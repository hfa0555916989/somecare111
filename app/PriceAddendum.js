// بطاقة السعر الحالي: المتجر 850 ريال (باقة واحدة)، والتطبيقات 1,700، والموقع التعريفي 150، ونظام إدارة الأملاك 1,700، والمحاسب المحترف 39 ريال شهرياً أو 390 سنوياً.
import { CARE_LINE_AR, CARE_LINE_EN } from "@/lib/store-care";

const ROWS = {
  ar: [
    {
      label: "المتجر الإلكتروني",
      price: "850 ريال مرة واحدة",
      note: "باقة واحدة فقط بكل المزايا، بدون اشتراكات، مع ربط بوابات الدفع وشركات الشحن.",
    },
    {
      label: "التطبيقات (متجر أو خدمات)",
      price: "1,700 ريال مرة واحدة",
      note: "تطبيقا iOS وAndroid مع الموقع ولوحة التحكم، لمتجر أو لخدمات.",
    },
    {
      label: "مجاناً مع كل باقة",
      price: "استضافة ودعم فني لسنة + دومين",
      note: "استضافة مجانية لمدة سنة، ودعم فني مجاني لمدة سنة، ودومين مجاني.",
    },
    {
      label: "الموقع التعريفي",
      price: "150 ريال",
      note: "موقع تعريفي احترافي بسعر ثابت مرة واحدة، يشمل لوحة تحكم مع إحصائيات الزوار، واستضافة ودعم فني لسنة، ودومين مجاني.",
    },
    {
      label: "نظام إدارة أملاك",
      price: "1,700 ريال",
      note: "نظام لإدارة الأملاك بلوحة تحكم، مع دومين واستضافة ودعم فني لسنة.",
    },
    {
      label: "المحاسب المحترف",
      price: "39 ريال شهرياً أو 390 ريال سنوياً",
      note: "برنامج محاسبة سحابي على almohasebpro.com، مع تجربة مجانية 7 أيام.",
    },
  ],
  en: [
    {
      label: "Online store",
      price: "850 SAR one-time",
      note: "One single package with every feature, no subscriptions, with payment and shipping integration.",
    },
    {
      label: "Apps (store or services)",
      price: "1,700 SAR one-time",
      note: "iOS and Android apps with the website and the control dashboard, for a store or for services.",
    },
    {
      label: "Free with every package",
      price: "1 year hosting and support + domain",
      note: "Free hosting for one year, free technical support for one year, and a free domain.",
    },
    {
      label: "Business website",
      price: "150 SAR",
      note: "A professional business website at a fixed one-time price, including a control panel with visitor statistics, a year of hosting and support, and a free domain.",
    },
    {
      label: "Property management system",
      price: "1,700 SAR",
      note: "A property management system with a control panel, with a domain, hosting and support for one year.",
    },
    {
      label: "Professional Accountant",
      price: "39 SAR a month or 390 SAR a year",
      note: "Cloud accounting software at almohasebpro.com, with a 7-day free trial.",
    },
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
        <p className="offer-policy">{en ? CARE_LINE_EN : CARE_LINE_AR}</p>
      </div>
    </section>
  );
}
