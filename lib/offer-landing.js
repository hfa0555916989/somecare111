// صفحة الهبوط الإعلانية /offer: باقة الانطلاقة. لا تُربط من القائمة الرئيسية ولا من قسم الأسعار.
import { PREVIOUS_WORK } from "./previous-work.js";
import { CONTACT_PHONE, CONTACT_WHATSAPP } from "./contact-scrub.js";
import { SBC_AUTH_NUMBER, SBC_FREELANCE_DOC } from "./sbc-certificate.js";

export const OFFER_PATH = "/offer";
export const OFFER_PRICE = 320;
export const OFFER_NAME = "باقة الانطلاقة";
export const OFFER_TITLE = "موقع لنشاطك بـ 320 ريال | المطور حسن";
export const OFFER_DESCRIPTION =
  "باقة الانطلاقة: موقع عربي من صفحة إلى 3 صفحات بتصميم على هوية نشاطك، مع زر واتساب ونموذج تواصل وخرائط قوقل، ودومين واستضافة للسنة الأولى. تسليم خلال 5 أيام.";

export const OFFER_WA_TEXT = "السلام عليكم، أرغب في باقة الانطلاقة";
export const OFFER_PHONE = CONTACT_PHONE;
export const OFFER_WHATSAPP = CONTACT_WHATSAPP;

export const OFFER_FEATURES = [
  "موقع عربي من صفحة واحدة إلى 3 صفحات، بتصميم مخصص على هوية العميل",
  "زر واتساب، ونموذج تواصل، وموقع النشاط على خرائط قوقل",
  "دومين واستضافة للسنة الأولى",
  "جولة تعديل واحدة",
  "تسليم خلال 5 أيام",
];

export const OFFER_STEPS = [
  { n: "1", title: "تواصل", text: "راسلنا على واتساب وحدّد نشاطك وما تحتاجه في الموقع." },
  { n: "2", title: "تصميم", text: "نصمّم الصفحات على هوية نشاطك، ثم نراجعها معك في جولة التعديل." },
  { n: "3", title: "تسليم", text: "نسلّم الموقع خلال 5 أيام بعد استلام المحتوى، مع الدومين والاستضافة للسنة الأولى." },
];

export const OFFER_FAQ = [
  {
    q: "ماذا تشمل باقة الانطلاقة؟",
    a: "موقع عربي من صفحة واحدة إلى 3 صفحات بتصميم مخصص على هوية نشاطك، مع زر واتساب ونموذج تواصل وموقع النشاط على خرائط قوقل، ودومين واستضافة للسنة الأولى، وجولة تعديل واحدة، وتسليم خلال 5 أيام.",
  },
  {
    q: "كم يستغرق التسليم؟",
    a: "التسليم خلال 5 أيام بعد استلام المحتوى اللازم منك.",
  },
  {
    q: "هل الدومين والاستضافة ضمن الباقة؟",
    a: "نعم. الباقة تشمل الدومين والاستضافة للسنة الأولى.",
  },
  {
    q: "هل تشمل الباقة لوحة تحكم أو نسخة إنجليزية؟",
    a: "لوحة التحكم والنسخة الإنجليزية ضمن الباقات الأعلى. تفاصيلها في صفحة الباقات على الموقع الرئيسي.",
  },
];

export const OFFER_TRUST =
  `مرخّص من وزارة الموارد البشرية (${SBC_FREELANCE_DOC}) • موثّق في المركز السعودي للأعمال (${SBC_AUTH_NUMBER})`;

export const OFFER_UPGRADE_NOTE =
  "لوحة التحكم والنسخة الإنجليزية ضمن الباقات الأعلى.";

// أعمال ظاهرة في المستودع، بدون بريك عود وحراجنا وعلوم حسن
const EXCLUDED_WORK = new Set(["breykoud", "hassantask", "transportrose"]);
export const OFFER_WORK = PREVIOUS_WORK.filter((item) => !EXCLUDED_WORK.has(item.id));

export function offerWaHref(text = OFFER_WA_TEXT) {
  return `https://wa.me/${OFFER_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function offerTelHref() {
  return `tel:+${OFFER_WHATSAPP}`;
}
