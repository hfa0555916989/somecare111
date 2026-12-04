import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAuthed } from "@/lib/auth";
import { getDiscounts, saveDiscounts } from "@/lib/discounts-store";
import { SERVICE_PACKAGES, packageTitle } from "@/lib/service-packages";

export const dynamic = "force-dynamic";

// الخصومات الحالية مع قائمة الباقات (لشاشة «الخصومات» في لوحة التحكم ولمنشئ العروض)
export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const packages = SERVICE_PACKAGES.map((p) => ({ slug: p.slug, cat: p.cat, title: packageTitle(p, "ar"), price: p.price }));
  return NextResponse.json({ discounts: await getDiscounts(), packages });
}

export async function PUT(req) {
  if (!(await isAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const res = await saveDiscounts(body?.discounts ?? body);
    if (!res.ok) return NextResponse.json({ error: "تحقق من الأسعار", errors: res.errors }, { status: 400 });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, discounts: res.discounts });
  } catch (e) {
    const msg = e.message === "DB_NOT_CONNECTED" ? "قاعدة البيانات غير مربوطة" : "تعذر الحفظ";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
