// بطاقة السعر الحالي: الموقع التعريفي في أربع باقات من 1,500، والمتجر في ثلاث باقات من 4,900، والموقع الخدمي مع التطبيق من 7,900، ونظام إدارة الأملاك 1,700، والمحاسب المحترف 39 ريال شهرياً أو 390 سنوياً.
import { CARE_LINE_AR, CARE_LINE_EN } from "@/lib/store-care";

const ROWS = {
  ar: [
    {
      label: "المتجر الإلكتروني",
      price: "4,900 / 6,900 / 8,500 ريال",
      note: "ثلاث باقات بدون اشتراكات، كلها مع ربط بوابات الدفع وشركات الشحن، وكل باقة أعلى تشمل ما قبلها.",
    },
    {
      label: "الموقع الخدمي مع التطبيق",
      price: "7,900 / 11,300 ريال",
      note: "موقع لاستقبال الطلبات أو الحجوزات مع تطبيقي iOS وAndroid ولوحة تحكم، والباقة المتكاملة حسب المتطلبات.",
    },
    {
      label: "مجاناً مع كل باقة",
      price: "استضافة ودعم فني لسنة + دومين",
      note: "استضافة مجانية لمدة سنة، ودعم فني مجاني لمدة سنة، ودومين مجاني.",
    },
    {
      label: "الموقع التعريفي",
      price: "1,500 / 2,300 / 3,900 / 4,800 ريال",
      note: "أربع باقات بسعر ثابت مرة واحدة، كلها بلوحة تحكم مع إحصائيات الزوار، واستضافة ودعم فني لسنة، ودومين مجاني. والمتقدمة تضيف بريد الشركة وحسابات الموظفين وتتبع الإعلانات.",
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
      price: "4,900 / 6,900 / 8,500 SAR",
      note: "Three packages with no subscriptions, all with payment and shipping integration; each higher package includes the one before.",
    },
    {
      label: "Service website with apps",
      price: "7,900 / 11,300 SAR",
      note: "A website for orders or bookings with iOS and Android apps and a dashboard; the complete package is priced on requirements.",
    },
    {
      label: "Free with every package",
      price: "1 year hosting and support + domain",
      note: "Free hosting for one year, free technical support for one year, and a free domain.",
    },
    {
      label: "Business website",
      price: "1,500 / 2,300 / 3,900 / 4,800 SAR",
      note: "Four packages at a fixed one-time price, all with a control panel with visitor statistics, a year of hosting and support, and a free domain. Advanced adds company email, staff accounts and ad tracking.",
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
