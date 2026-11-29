// شهادة توثيق التجارة الإلكترونية من المركز السعودي للأعمال
export const SBC_SEAL_TOKEN = "amJiNWxSREdOZEx2Rm9UU3poNFV4UT09";
export const SBC_SEAL_SCRIPT = "https://eauthenticate.saudibusiness.gov.sa/EAuthSealApi/seal.js";
export const SBC_AUTH_NUMBER = "0000341941";
// صفحة التفاصيل الرسمية تتطلب معامل vt مؤقتاً؛ بدونه يحوّل التطبيق إلى نموذج البحث الفارغ.
// /verify-certificate يجلب ختماً جديداً ويحوّل إلى رابط التفاصيل الرسمي بـ vt حديث.
export const SBC_VERIFY_ORIGIN = "https://eauthenticate.saudibusiness.gov.sa";
export const SBC_SEAL_PAGE = `${SBC_VERIFY_ORIGIN}/EAuthSealApi/seal`;
export const SBC_INQUIRY_URL = `${SBC_VERIFY_ORIGIN}/inquiry`;
export const SBC_VERIFY_PATH = "/verify-certificate";
export const SBC_VERIFY_URL = SBC_VERIFY_PATH;
export const SBC_CERT_IMAGE = "/certificates/sbc-ecommerce-certificate.png";
export const SBC_CERT_PDF = "/certificates/sbc-ecommerce-certificate.pdf";
export const SBC_FREELANCE_DOC = "FL-273857775";
export const SBC_ISSUED = "04/11/2026";
export const SBC_EXPIRES = "28/09/2027";

export function sbcVerifyHref(lang) {
  return lang === "en" ? `${SBC_VERIFY_PATH}?lang=en` : SBC_VERIFY_PATH;
}

export function extractSbcCertificateDetailsUrl(html, authNumber = SBC_AUTH_NUMBER) {
  const text = String(html || "").replace(/&amp;/g, "&");
  const escaped = String(authNumber).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const absolute = new RegExp(
    `https://eauthenticate\\.saudibusiness\\.gov\\.sa/certificate-details/${escaped}(?:/[^\\s"\'<>]+)?(?:\\?[^\\s"\'<>]+)?`,
    "i",
  );
  const relative = new RegExp(
    `(?:href\\s*=\\s*["\'])(/certificate-details/${escaped}(?:/[^\\s"\'<>]+)?(?:\\?[^\\s"\'<>]+)?)`,
    "i",
  );
  const abs = text.match(absolute);
  const rel = !abs && text.match(relative);
  const raw = abs ? abs[0] : rel ? SBC_VERIFY_ORIGIN + rel[1] : null;
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.hostname !== "eauthenticate.saudibusiness.gov.sa") return null;
    const parts = u.pathname.split("/").filter(Boolean);
    if (parts[0] !== "certificate-details" || parts[1] !== authNumber) return null;
    const vt = u.searchParams.get("vt") || parts[2] || "";
    if (!vt) return null;
    return u.toString();
  } catch {
    return null;
  }
}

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

export async function resolveOfficialSbcVerifyUrl({ lang = "ar", fetchImpl = fetch } = {}) {
  const safeLang = lang === "en" ? "en" : "ar";
  const seal = `${SBC_SEAL_PAGE}?token=${encodeURIComponent(SBC_SEAL_TOKEN)}&lang=${encodeURIComponent(safeLang)}&pos=bottom`;
  try {
    const res = await fetchImpl(seal, {
      cache: "no-store",
      headers: {
        Accept: "text/html",
        "User-Agent": "Mozilla/5.0 (compatible; hassandev.sa certificate verify)",
      },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const dest = extractSbcCertificateDetailsUrl(await res.text());
      if (dest) return dest;
    }
  } catch {}
  return SBC_INQUIRY_URL;
}
