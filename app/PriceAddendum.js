// بطاقة السعر الحالي: الموقع التعريفي في ثلاث باقات من 4,900، والمتجر في ثلاث باقات من 8,500، والموقع الخدمي مع التطبيق من 10,900، ونظام إدارة الأملاك 1,700، والمحاسب المحترف 39 ريال شهرياً أو 390 سنوياً.
import { CARE_LINE_AR, CARE_LINE_EN } from "@/lib/store-care";

const ROWS = {
  ar: [
    {
      label: "المتجر الإلكتروني",
      price: "8,500 / 16,500 / 22,500 ريال",
      note: "ثلاث باقات بدون اشتراكات، كلها مع ربط بوابات الدفع وشركات الشحن، وكل باقة أعلى تشمل ما قبلها.",
    },
    {
      label: "الموقع الخدمي مع التطبيق",
      price: "10,900 / 14,900 ريال",
      note: "موقع لاستقبال الطلبات أو الحجوزات مع تطبيقي iOS وAndroid ولوحة تحكم، والباقة المتكاملة حسب المتطلبات.",
    },
    {
      label: "مجاناً مع كل باقة",
      price: "استضافة ودعم فني لسنة + دومين",
      note: "استضافة مجانية لمدة سنة، ودعم فني مجاني لمدة سنة، ودومين مجاني.",
    },
    {
      label: "الموقع التعريفي",
      price: "4,900 / 7,900 / 10,900 ريال",
      note: "ثلاث باقات بسعر ثابت مرة واحدة، كلها بلوحة تحكم مع إحصائيات الزوار، واستضافة ودعم فني لسنة، ودومين مجاني. والمتقدمة تضيف بريد الشركة وحسابات الموظفين وتتبع الإعلانات.",
    },
    {
      label: "باقة الشركات",
      price: "32,000 ريال سنوياً",
      note: "دفع سنوي فقط بلا خيار شهري. تصميم وبناء الموقع بكل مميزات الباقة المتقدمة، ودعم بأولوية، و3 تعديلات شهرياً، وتقرير شهري. الاستضافة المحلية والبريد الرسمي إضافة بـ 4,500 ريال سنوياً.",
    },
    {
      label: "أنظمة إدارة الأعمال (محاماة وأملاك)",
      price: "7,900 / 12,500 / 17,300 ريال",
      note: "نظام لإدارة مكتب محاماة أو أملاك بلوحة تحكم، مع دومين واستضافة ودعم فني لسنة.",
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
      price: "8,500 / 16,500 / 22,500 SAR",
      note: "Three packages with no subscriptions, all with payment and shipping integration; each higher package includes the one before.",
    },
    {
      label: "Service website with apps",
      price: "10,900 / 14,900 SAR",
      note: "A website for orders or bookings with iOS and Android apps and a dashboard; the complete package is priced on requirements.",
    },
    {
      label: "Free with every package",
      price: "1 year hosting and support + domain",
      note: "Free hosting for one year, free technical support for one year, and a free domain.",
    },
    {
      label: "Business website",
      price: "4,900 / 7,900 / 10,900 SAR",
      note: "Three packages at a fixed one-time price, all with a control panel with visitor statistics, a year of hosting and support, and a free domain. Advanced adds company email, staff accounts and ad tracking.",
    },
    {
      label: "Company package",
      price: "32,000 SAR a year",
      note: "Annual payment only, with no monthly option. Design and build with every Advanced-package feature, priority support, 3 revisions a month, and a monthly report. Local hosting and official email are an add-on at 4,500 SAR a year.",
    },
    {
      label: "Property management system",
      price: "7,900 / 12,500 / 17,300 SAR",
      note: "A management system for a law office or a property business, with a control panel, with a domain, hosting and support for one year.",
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
