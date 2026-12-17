// قوالب وثائق جاهزة تظهر في لوحة التحكم ← الوثائق ← «قوالب جاهزة».
// الضغط على القالب يفتحه في المحرر كمسودة جديدة جاهزة للحفظ.
// بيانات العملاء الشخصية لا تُكتب في هذه الملفات لأن المستودع عام، وتُقرأ من متغير البيئة
// DOC_TEMPLATE_CLIENTS في Vercel، بصيغة JSON مفتاحها بداية مفتاح القالب:
//   {"law-office": {"name": "...", "phone": "05..."}}
import lawOfficeQuote from "../docs-templates/law-office-local-hosting.quote.json";
import lawOfficeContract from "../docs-templates/law-office-local-hosting.json";
import websiteAdvancedQuote from "../docs-templates/website-advanced.quote.json";
import websiteAdvancedContract from "../docs-templates/website-advanced.json";
import websiteAdvancedInvoice from "../docs-templates/website-advanced.invoice.json";
import dentalClinicQuote from "../docs-templates/dental-clinic-website.quote.json";
import care3yCompleteQuote from "../docs-templates/care-3y-complete.quote.json";
import storeFullAppsReferenceQuote from "../docs-templates/store-full-apps-reference-design.quote.json";

export const DOC_TEMPLATES = [
  { key: "dental-clinic-website-quote", label: "عرض سعر: موقع تعريفي لمستوصف أسنان، عربي وإنجليزي (2,300 ريال)", doc: dentalClinicQuote },
  { key: "store-full-apps-reference-quote", label: "عرض سعر: متجر الباقة المتكاملة + تطبيقا iOS وAndroid بتصميم مطابق لموقع مرجعي (13,000 ريال)", doc: storeFullAppsReferenceQuote },
  { key: "care-3y-complete-quote", label: "عرض سعر: شراكة 3 سنوات، صيانة وإدارة محتوى، الباقة المتكاملة (42,300 ريال)", doc: care3yCompleteQuote },
  { key: "website-advanced-quote", label: "عرض سعر: موقع تعريفي + الخصائص المتقدمة (4,800 ريال)", doc: websiteAdvancedQuote },
  { key: "website-advanced-contract", label: "عقد: موقع تعريفي + الخصائص المتقدمة (4,800 ريال)", doc: websiteAdvancedContract },
  { key: "website-advanced-invoice", label: "فاتورة: موقع تعريفي + الخصائص المتقدمة (4,800 ريال)", doc: websiteAdvancedInvoice },
  { key: "law-office-quote", label: "عرض سعر: نظام مكتب المحاماة (1,300 ريال)", doc: lawOfficeQuote },
  { key: "law-office-contract", label: "عقد: نظام مكتب المحاماة (1,300 ريال)", doc: lawOfficeContract },
];

const CLIENT_FIELDS = ["name", "company", "idNumber", "phone", "email", "city"];

// يقبل أكثر من متغير بنفس الصيغة (DOC_TEMPLATE_CLIENTS ثم DOC_TEMPLATE_CLIENTS_EXTRA)
export function templatesWithClients(...raws) {
  let clients = {};
  for (const raw of raws) {
    try {
      const parsed = JSON.parse(raw || "{}");
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) clients = { ...clients, ...parsed };
    } catch {}
  }
  return DOC_TEMPLATES.map((t) => {
    const prefix = Object.keys(clients)
      .filter((p) => t.key === p || t.key.startsWith(p + "-"))
      .sort((a, b) => b.length - a.length)[0];
    const extra = prefix ? clients[prefix] || {} : {};
    const client = { ...(t.doc.client || {}) };
    for (const f of CLIENT_FIELDS) if (typeof extra[f] === "string" && extra[f].trim()) client[f] = extra[f].trim();
    return { ...t, doc: { ...t.doc, client } };
  });
}
