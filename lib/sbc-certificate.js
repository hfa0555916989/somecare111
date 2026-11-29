// شهادة توثيق التجارة الإلكترونية من المركز السعودي للأعمال
export const SBC_SEAL_TOKEN = "amJiNWxSREdOZEx2Rm9UU3poNFV4UT09";
export const SBC_SEAL_SCRIPT = "https://eauthenticate.saudibusiness.gov.sa/EAuthSealApi/seal.js";
// رابط التحقق الرسمي لكل شهادة، كما يبنيه seal.js (مسار certificate-details + رقم التوثيق).
// المعامل vt في زر الختم مُوقَّت، لذلك نستخدم المسار الثابت دون vt.
export const SBC_VERIFY_URL = "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941";
export const SBC_AUTH_NUMBER = "0000341941";
export const SBC_CERT_IMAGE = "/certificates/sbc-ecommerce-certificate.png";
export const SBC_CERT_PDF = "/certificates/sbc-ecommerce-certificate.pdf";
export const SBC_FREELANCE_DOC = "FL-273857775";
export const SBC_ISSUED = "04/11/2026";
export const SBC_EXPIRES = "28/09/2027";

export function sbcCopy(lang) {
  if (lang === "en") {
    return {
      kicker: "Authenticated by the Saudi Business Center",
      type: "E-Commerce Authentication Certificate",
      numberLabel: "No.",
      verify: "Verify certificate",
      view: "View certificate",
      download: "Download PDF",
      close: "Close",
      status: "Active",
      issued: "Issued",
      expires: "Expires",
      basedOn: "Based on Freelance Certificate",
      alt: "E-Commerce Authentication Certificate number 0000341941, issued by the Saudi Business Center",
    };
  }
  return {
    kicker: "موثّق من المركز السعودي للأعمال",
    type: "شهادة توثيق التجارة الإلكترونية",
    numberLabel: "رقم",
    verify: "تحقق من الشهادة",
    view: "عرض الشهادة",
    download: "تحميل PDF",
    close: "إغلاق",
    status: "سارية",
    issued: "تاريخ الإصدار",
    expires: "تاريخ الانتهاء",
    basedOn: "بناءً على وثيقة العمل الحر",
    alt: "شهادة توثيق التجارة الإلكترونية رقم 0000341941 الصادرة من المركز السعودي للأعمال",
  };
}
