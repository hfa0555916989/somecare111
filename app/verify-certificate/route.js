import { NextResponse } from "next/server";
import { resolveOfficialSbcVerifyUrl } from "@/lib/sbc-certificate";

export const dynamic = "force-dynamic";

function langOf(req) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("lang") || "").toLowerCase();
  if (q === "en" || q === "ar") return q;
  const referer = req.headers.get("referer") || "";
  try {
    if (/\/en(\/|$|\?)/.test(new URL(referer).pathname)) return "en";
  } catch {}
  return "ar";
}

// يحوّل الزائر إلى صفحة التفاصيل الرسمية بعد جلب vt حديث من ختم المركز السعودي للأعمال
export async function GET(req) {
  const dest = await resolveOfficialSbcVerifyUrl({ lang: langOf(req) });
  return NextResponse.redirect(dest, 302);
}
