// الخصومات على الباقات: إعدادات يتحكم بها حسن من لوحة التحكم (الخصومات) بدون تعديل الكود.
// دوال نقية بدون استيراد من ملفات أخرى حتى تعمل في الخادم والمتصفح وسكربتات الاختبار.
// الشكل المحفوظ: { enabled, items: { [slug]: { on, mode: "price" | "percent", price, percent, endDate, label } } }
// السعر الرسمي في service-packages.js لا يتغير أبداً، والخصم يُحسب فوقه وقت العرض.

export const DISCOUNT_KEY = "site:discounts";
// نصوص الشريط الافتراضية: شريط الرئيسية (مع زر تواصل الآن) وشريط صفحات المتاجر. تُعدَّل من لوحة التحكم.
export const DEFAULT_BANNER_TEXT = "خصم خاص، تواصل الآن";
export const DEFAULT_BANNER_CTA = "تواصل الآن";
export const DEFAULT_STORE_STRIP = "خصم خاص";
export const EMPTY_DISCOUNTS = { enabled: false, items: {}, bannerText: DEFAULT_BANNER_TEXT, bannerCta: DEFAULT_BANNER_CTA, storeStripText: DEFAULT_STORE_STRIP };

// باقات الدعم الفني السنوية وباقة الشركات (سعر سنوي ثابت) لا يُطبَّق عليها أي خصم
export const isDiscountable = (slug) => {
  const s = String(slug || "");
  return !s.startsWith("support-") && s !== "website-companies";
};

const toInt = (v) => {
  const n = Math.round(Number(String(v ?? "").replace(/[^0-9.]/g, "")));
  return Number.isFinite(n) ? n : 0;
};
const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v || ""));

// نهاية يوم الانتهاء بتوقيت الرياض (UTC+3 طوال السنة)
export function discountEndMs(endDate) {
  return isDate(endDate) ? Date.parse(`${endDate}T23:59:59.999+03:00`) : Infinity;
}

export function percentPrice(list, percent) {
  return Math.round((Number(list) * (100 - Number(percent))) / 100);
}

// يرجع نص الخطأ بالعربية، أو "" إذا كان الخصم صالحاً
export function validateDiscountItem(item, list) {
  if (!item || !item.on) return "";
  const l = Number(list);
  let price;
  if (item.mode === "percent") {
    const pc = Number(item.percent);
    if (!Number.isFinite(pc) || pc < 1 || pc > 99) return "النسبة يجب أن تكون بين 1 و99";
    price = percentPrice(l, pc);
  } else {
    price = Number(item.price);
  }
  if (!Number.isFinite(price) || price <= 0) return "سعر الخصم يجب أن يكون أكبر من صفر";
  if (price >= l) return "سعر الخصم يجب أن يكون أقل من السعر الأصلي";
  if (item.endDate && !isDate(item.endDate)) return "تاريخ الانتهاء غير صالح";
  return "";
}

// ينظّف الإعدادات الخام: يحذف ما ليس باقة معروفة. listPrice(slug) ترجع السعر الرسمي أو 0 للباقة غير المعروفة
export function cleanDiscounts(raw, listPrice) {
  const items = {};
  const src = raw && typeof raw.items === "object" && raw.items ? raw.items : {};
  for (const [slug, v] of Object.entries(src)) {
    if (!isDiscountable(slug) || !listPrice(slug)) continue;
    items[slug] = {
      on: !!v?.on,
      mode: v?.mode === "percent" ? "percent" : "price",
      price: toInt(v?.price),
      percent: Math.min(99, Math.max(0, Number(v?.percent) || 0)),
      endDate: isDate(v?.endDate) ? v.endDate : "",
      label: String(v?.label ?? "").trim().slice(0, 40),
    };
  }
  const txt = (v, d, max) => String(v ?? "").trim().slice(0, max) || d;
  return {
    enabled: !!raw?.enabled,
    items,
    bannerText: txt(raw?.bannerText, DEFAULT_BANNER_TEXT, 120),
    bannerCta: txt(raw?.bannerCta, DEFAULT_BANNER_CTA, 30),
    storeStripText: txt(raw?.storeStripText, DEFAULT_STORE_STRIP, 120),
  };
}

// الخصم الفعّال لباقة الآن، أو null: يتطلب المفتاح العام والخصم الخاص وصحة السعر وعدم انتهاء التاريخ
export function activeDiscount(slug, list, discounts, now = Date.now()) {
  if (!discounts?.enabled || !isDiscountable(slug)) return null;
  const item = discounts.items?.[slug];
  const l = Number(list);
  if (!item?.on || !(l > 0) || validateDiscountItem(item, l)) return null;
  const t = typeof now === "number" ? now : Date.parse(now);
  if (Number.isFinite(t) && t > discountEndMs(item.endDate)) return null;
  const price = item.mode === "percent" ? percentPrice(l, item.percent) : Math.round(Number(item.price));
  const percent = Math.round(((l - price) / l) * 100);
  return { slug, list: l, price, amount: l - price, percent, label: item.label || `خصم ${percent}%`, endDate: item.endDate || "" };
}

// هل هناك خصم فعّال على أي باقة الآن؟ (يتحكم بظهور الأشرطة)
export function anyActiveDiscount(discounts, listPrice, now = Date.now()) {
  if (!discounts?.enabled) return false;
  return Object.keys(discounts.items || {}).some((slug) => activeDiscount(slug, listPrice(slug), discounts, now));
}
