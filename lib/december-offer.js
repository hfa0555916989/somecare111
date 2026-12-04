// عرض ديسمبر 2026: الموقع التعريفي الأساسي بـ 230 ريال بدل 2,300، شامل الدومين والاستضافة لأول سنة والدعم الفني.
// ينطفئ تلقائياً بعد نهاية 31 ديسمبر 2026 بتوقيت الرياض، بفحص للتاريخ وقت الطلب أو في المتصفح (وليس عند البناء فقط).
// السعر الرسمي في service-packages.js يبقى 2,300.

import { cardPackageSlug, formatPrice, packageBySlug, packageDocParts } from "./service-packages.js";

export const DEC_OFFER_SLUG = "intro-basic";
export const DEC_OFFER_WA_MESSAGE = "السلام عليكم، أبي أستفيد من عرض ديسمبر: الموقع التعريفي بـ 230 ريال شامل الدومين والاستضافة لأول سنة";

export function decemberOfferWaLink(whatsapp) {
  const wa = String(whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${wa}?text=${encodeURIComponent(DEC_OFFER_WA_MESSAGE)}`;
}

export const DEC_OFFER_ORIGINAL = 2300;
export const DEC_OFFER_PRICE = 230;
// ديسمبر 2026 كاملاً بتوقيت آسيا/الرياض (UTC+3 طوال السنة)
export const DEC_OFFER_START_ISO = "2026-12-01T00:00:00+03:00";
export const DEC_OFFER_END_ISO = "2027-01-01T00:00:00+03:00";

const startMs = () => Date.parse(DEC_OFFER_START_ISO);
const endMs = () => Date.parse(DEC_OFFER_END_ISO);

export function isDecemberOfferActive(now = Date.now()) {
  const t = typeof now === "number" ? now : Date.parse(now);
  return Number.isFinite(t) && t >= startMs() && t < endMs();
}

export function offerPackageSlug(pkgOrSlug) {
  if (typeof pkgOrSlug === "string") return pkgOrSlug;
  return pkgOrSlug?.slug || cardPackageSlug(pkgOrSlug) || "";
}

export function isDecemberOfferPackage(pkgOrSlug) {
  return offerPackageSlug(pkgOrSlug) === DEC_OFFER_SLUG;
}

export function packageSellPrice(pkgOrSlug, now = Date.now()) {
  const pkg = typeof pkgOrSlug === "string" ? packageBySlug(pkgOrSlug) : pkgOrSlug;
  const slug = offerPackageSlug(pkg || pkgOrSlug);
  const raw = pkg?.price ?? (slug === DEC_OFFER_SLUG ? DEC_OFFER_ORIGINAL : "");
  const regular = Number(String(raw).replace(/[^0-9.]/g, ""));
  if (slug === DEC_OFFER_SLUG && isDecemberOfferActive(now)) return DEC_OFFER_PRICE;
  return regular;
}

export function decemberOfferCopy(lang = "ar") {
  if (lang === "en") {
    return {
      badge: "December offer",
      title: "Introductory website for 230 SAR instead of 2,300",
      note: "Includes the domain and hosting for the first year, plus technical support. Valid during December 2026 only.",
      includeNote: "Includes the domain and hosting for the first year",
      details: "Package details",
      order: "Order now",
      was: formatPrice(DEC_OFFER_ORIGINAL),
      now: formatPrice(DEC_OFFER_PRICE),
      unit: "SAR",
    };
  }
  return {
    badge: "عرض ديسمبر",
    title: "الموقع التعريفي بـ 230 ريال بدل 2,300",
    note: "شامل الدومين والاستضافة لأول سنة، والدعم الفني. العرض خلال ديسمبر 2026 فقط.",
    includeNote: "شامل الدومين والاستضافة لأول سنة",
    details: "تفاصيل الباقة",
    order: "اطلب الآن",
    was: formatPrice(DEC_OFFER_ORIGINAL),
    now: formatPrice(DEC_OFFER_PRICE),
    unit: "ريال",
  };
}

// سكربت في <head> يضبط الفئة قبل الرسم حتى لا يظهر سعر خاطئ إذا بقيت صفحة مخزّنة بعد انتهاء العرض أو أثناءه.
export const DEC_OFFER_BOOT = `(function(){try{var a=Date.now()>=Date.parse(${JSON.stringify(DEC_OFFER_START_ISO)})&&Date.now()<Date.parse(${JSON.stringify(DEC_OFFER_END_ISO)});document.documentElement.classList.toggle("dec-offer",a)}catch(e){}})();`;

export function applyDecemberOfferToParts(parts, now = Date.now()) {
  if (!parts || parts.pkg !== DEC_OFFER_SLUG || !isDecemberOfferActive(now)) return parts;
  const section = parts.sections?.[0];
  if (!section) return parts;
  const title = section.title;
  return {
    ...parts,
    sections: [
      {
        ...section,
        price: DEC_OFFER_PRICE,
        desc: `باقة «${title}» بسعر عرض ديسمبر ${formatPrice(DEC_OFFER_PRICE)} ريال بدل ${formatPrice(DEC_OFFER_ORIGINAL)} ريال تُدفع مرة واحدة، وتشمل الدومين والاستضافة لأول سنة والدعم الفني، بالمواصفات المذكورة في ملحق هذه الوثيقة.`,
      },
      ...parts.sections.slice(1),
    ],
  };
}

export function packageDocPartsForOffer(slugOrPkg, opts, now = Date.now()) {
  const parts = packageDocParts(slugOrPkg, opts);
  return applyDecemberOfferToParts(parts, now);
}

export const DEC_OFFER_PRICING_RULE = `December 2026 limited offer: the intro-basic business website (الموقع التعريفي، الباقة الأساسية) is 230 SAR instead of 2,300 SAR, including the domain and hosting for the first year plus technical support. Quotes and contracts for intro-basic generated during December 2026 (until 31 Dec 2026, 23:59 Asia/Riyadh) MUST use 230 SAR. Do not use 2,300 for that package while the offer is active. Other packages stay at their published prices.`;
