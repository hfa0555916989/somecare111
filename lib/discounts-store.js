// قراءة وحفظ إعدادات الخصومات (Upstash Redis كباقي بيانات الموقع، وملف محلي عند التشغيل على الجهاز فقط).
import { cache } from "react";
import { promises as fs } from "fs";
import path from "path";
import { redis } from "./content";
import { SERVICE_PACKAGES } from "./service-packages.js";
import { DISCOUNT_KEY, EMPTY_DISCOUNTS, cleanDiscounts, isDiscountable, validateDiscountItem } from "./discounts.js";

const LOCAL_FILE = path.join(process.cwd(), ".data", "discounts.json");
const localAllowed = () => !process.env.VERCEL;

export const listPriceOf = (slug) => (isDiscountable(slug) ? SERVICE_PACKAGES.find((p) => p.slug === slug)?.price || 0 : 0);

async function load() {
  const r = redis();
  try {
    if (r) return cleanDiscounts(await r.get(DISCOUNT_KEY), listPriceOf);
    if (localAllowed()) return cleanDiscounts(JSON.parse(await fs.readFile(LOCAL_FILE, "utf8")), listPriceOf);
  } catch (e) {
    if (r) console.error("Discounts read failed", e);
  }
  return EMPTY_DISCOUNTS;
}

// يُقرأ مرة واحدة لكل طلب صفحة، ولا يُخزَّن بين الطلبات فيظهر التعديل فوراً
export const getDiscounts = cache(load);

// يتحقق ثم يحفظ. يرجع { ok, errors } وفيه رسالة لكل باقة فيها خطأ
export async function saveDiscounts(raw) {
  const clean = cleanDiscounts(raw, listPriceOf);
  const errors = {};
  for (const [slug, item] of Object.entries(clean.items)) {
    const err = validateDiscountItem(item, listPriceOf(slug));
    if (err) errors[slug] = err;
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  const r = redis();
  if (r) await r.set(DISCOUNT_KEY, clean);
  else if (localAllowed()) {
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, JSON.stringify(clean, null, 2));
  } else throw new Error("DB_NOT_CONNECTED");
  return { ok: true, discounts: clean };
}
