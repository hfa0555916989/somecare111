import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { createDraftDoc } from "@/lib/pricing";
import { SERVICE_PACKAGES, packageTitle, formatPrice } from "@/lib/service-packages";
import { packageDocPartsForOffer, packageSellPrice } from "@/lib/december-offer";
import { getDiscounts } from "@/lib/discounts-store";

export const dynamic = "force-dynamic";

// قائمة الباقات التفصيلية (لاختيار الباقة في عرض السعر أو العقد)
export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const discounts = await getDiscounts();
  return NextResponse.json({
    items: SERVICE_PACKAGES.map((p) => ({ slug: p.slug, cat: p.cat, title: packageTitle(p, "ar"), price: packageSellPrice(p, Date.now(), discounts), customFeatures: p.customFeatures || 0 })),
  });
}

// ينشئ مسودة عرض سعر أو عقد من الباقة: السعر والمواصفات الكاملة والمشمول وغير المشمول والتسليم والدعم
// { slug, type: "quote" | "contract", client: {...}, customFeatures: [..], ref }
export async function POST(req) {
  if (!(await isAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const parts = packageDocPartsForOffer(String(b.slug || ""), { customFeatures: b.customFeatures }, Date.now(), await getDiscounts());
  if (!parts) return NextResponse.json({ error: "باقة غير معروفة" }, { status: 400 });
  const type = b.type === "contract" ? "contract" : "quote";
  try {
    const item = await createDraftDoc({
      type,
      title: parts.title,
      intro: parts.discount
        ? `${type === "contract" ? "عقد" : "عرض سعر"} لباقة ${parts.title} بسعرها الأصلي ${formatPrice(parts.discount.list)} ريال مع ${parts.discount.label}، فيكون السعر بعد الخصم ${formatPrice(parts.discount.price)} ريال، بالمواصفات الكاملة في الملحق.`
        : `${type === "contract" ? "عقد" : "عرض سعر"} لباقة ${parts.title} بسعر ${formatPrice(parts.sections[0].price)} ريال، بالمواصفات الكاملة في الملحق.`,
      discount: parts.discount ? parts.discount.amount : 0,
      discountType: "amount",
      client: b.client || {},
      sections: parts.sections,
      duration: parts.duration,
      support: parts.support,
      annex: parts.annex,
      pkg: parts.pkg,
      customFeatures: parts.customFeatures,
      ref: b.ref || "",
    });
    return NextResponse.json({ item });
  } catch (e) {
    return NextResponse.json({ error: e.message === "DB_NOT_CONNECTED" ? "قاعدة البيانات غير مربوطة" : "تعذر الإنشاء" }, { status: 500 });
  }
}
