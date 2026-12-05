// السعر الفعّال للباقة: السعر الرسمي من service-packages.js، وخصم لوحة التحكم (الخصومات) إن كان مفعّلاً وفعّالاً.
// discounts تُمرَّر من الخادم. بدون خصم مفعّل يكون السعر هو الرسمي.
import { cardPackageSlug, packageBySlug, packageDocParts } from "./service-packages.js";
import { activeDiscount } from "./discounts.js";

export function offerPackageSlug(pkgOrSlug) {
  if (typeof pkgOrSlug === "string") return pkgOrSlug;
  return pkgOrSlug?.slug || cardPackageSlug(pkgOrSlug) || "";
}

// السعر الرسمي للباقة (قبل أي خصم)
export function packageListPrice(pkgOrSlug) {
  const pkg = typeof pkgOrSlug === "string" ? packageBySlug(pkgOrSlug) : pkgOrSlug;
  return Number(String(pkg?.price ?? "").replace(/[^0-9.]/g, ""));
}

export function packageSellPrice(pkgOrSlug, now = Date.now(), discounts = null) {
  const slug = offerPackageSlug(pkgOrSlug);
  const regular = packageListPrice(pkgOrSlug);
  const d = activeDiscount(slug, regular, discounts, now);
  return d && d.price < regular ? d.price : regular;
}

// حالة السعر لباقة: plain بدون خصم، أو discount عند وجود خصم فعّال
export function priceStates(slugOrPkg, discounts = null, now = Date.now()) {
  const slug = offerPackageSlug(slugOrPkg);
  const list = packageListPrice(slugOrPkg);
  const d = activeDiscount(slug, list, discounts, now);
  const regular = d
    ? { kind: "discount", list, price: d.price, percent: d.percent, label: d.label }
    : { kind: "plain", list, price: list };
  return { regular, sale: null };
}

// خصم لوحة التحكم الفعّال أو null
export function winningDiscount(pkgOrSlug, now = Date.now(), discounts = null) {
  return activeDiscount(offerPackageSlug(pkgOrSlug), packageListPrice(pkgOrSlug), discounts, now) || null;
}

// بنود الوثيقة الجديدة: السعر الأصلي في البند ومبلغ الخصم (إن وُجد) في parts.discount
export function packageDocPartsForOffer(slugOrPkg, opts, now = Date.now(), discounts = null) {
  const parts = packageDocParts(slugOrPkg, opts);
  const d = parts ? winningDiscount(parts.pkg, now, discounts) : null;
  if (!d) return parts;
  return { ...parts, discount: { amount: d.amount, price: d.price, list: d.list, percent: d.percent, label: d.label } };
}
