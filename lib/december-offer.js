// عرض ديسمبر 2026: الموقع التعريفي الأساسي بـ 230 ريال بدل 2,300، شامل الدومين والاستضافة لأول سنة والدعم الفني.
// ينطفئ تلقائياً بعد نهاية 31 ديسمبر 2026 بتوقيت الرياض، بفحص للتاريخ وقت الطلب أو في المتصفح (وليس عند البناء فقط).
// السعر الرسمي في service-packages.js يبقى 2,300.

import { cardPackageSlug, formatPrice, packageBySlug, packageDocParts } from "./service-packages.js";
import { activeDiscount } from "./discounts.js";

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

// السعر الرسمي للباقة (قبل أي عرض أو خصم)
export function packageListPrice(pkgOrSlug) {
  const pkg = typeof pkgOrSlug === "string" ? packageBySlug(pkgOrSlug) : pkgOrSlug;
  const slug = offerPackageSlug(pkg || pkgOrSlug);
  const raw = pkg?.price ?? (slug === DEC_OFFER_SLUG ? DEC_OFFER_ORIGINAL : "");
  return Number(String(raw).replace(/[^0-9.]/g, ""));
}

// أدنى سعر فعّال: عرض ديسمبر وخصم لوحة التحكم (الخصومات)، والأقل منهما يفوز. discounts تُمرَّر من الخادم.
export function packageSellPrice(pkgOrSlug, now = Date.now(), discounts = null) {
  const pkg = typeof pkgOrSlug === "string" ? packageBySlug(pkgOrSlug) : pkgOrSlug;
  const slug = offerPackageSlug(pkg || pkgOrSlug);
  const regular = packageListPrice(pkgOrSlug);
  let price = regular;
  if (slug === DEC_OFFER_SLUG && isDecemberOfferActive(now)) price = DEC_OFFER_PRICE;
  const d = activeDiscount(slug, regular, discounts, now);
  if (d && d.price < price) price = d.price;
  return price;
}

// حالتا عرض السعر لباقة: regular = خارج عرض ديسمبر (سعر عادي أو خصم لوحة التحكم)، و sale = سعر عرض ديسمبر إن كان أقل
export function priceStates(slugOrPkg, discounts = null, now = Date.now()) {
  const slug = offerPackageSlug(typeof slugOrPkg === "string" ? packageBySlug(slugOrPkg) || slugOrPkg : slugOrPkg);
  const list = packageListPrice(slugOrPkg);
  const d = activeDiscount(slug, list, discounts, now);
  const regular = d
    ? { kind: "discount", list, price: d.price, percent: d.percent, label: d.label }
    : { kind: "plain", list, price: list };
  const sale = slug === DEC_OFFER_SLUG && DEC_OFFER_PRICE < regular.price
    ? { kind: "december", list, price: DEC_OFFER_PRICE, percent: Math.round(((list - DEC_OFFER_PRICE) / list) * 100), label: "" }
    : null;
  return { regular, sale };
}

// خصم لوحة التحكم الفعّال إذا كان هو الأقل (وليس عرض ديسمبر)، وإلا null
export function winningDiscount(pkgOrSlug, now = Date.now(), discounts = null) {
  const slug = offerPackageSlug(typeof pkgOrSlug === "string" ? packageBySlug(pkgOrSlug) || pkgOrSlug : pkgOrSlug);
  const d = activeDiscount(slug, packageListPrice(pkgOrSlug), discounts, now);
  if (!d) return null;
  if (slug === DEC_OFFER_SLUG && isDecemberOfferActive(now) && DEC_OFFER_PRICE <= d.price) return null;
  return d;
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

// الوثيقة الجديدة: عرض ديسمبر كما كان، أو خصم لوحة التحكم (السعر الأصلي في البند ومبلغ الخصم في parts.discount)
export function packageDocPartsForOffer(slugOrPkg, opts, now = Date.now(), discounts = null) {
  const parts = packageDocParts(slugOrPkg, opts);
  const d = parts ? winningDiscount(parts.pkg, now, discounts) : null;
  if (!d) return applyDecemberOfferToParts(parts, now);
  return { ...parts, discount: { amount: d.amount, price: d.price, list: d.list, percent: d.percent, label: d.label } };
}

export const DEC_OFFER_PRICING_RULE = `December 2026 limited offer: the intro-basic business website (الموقع التعريفي، الباقة الأساسية) is 230 SAR instead of 2,300 SAR, including the domain and hosting for the first year plus technical support. Quotes and contracts for intro-basic generated during December 2026 (until 31 Dec 2026, 23:59 Asia/Riyadh) MUST use 230 SAR. Do not use 2,300 for that package while the offer is active. Other packages stay at their published prices.`;
