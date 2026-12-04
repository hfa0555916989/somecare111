import crypto from "crypto";
import { NextResponse } from "next/server";
import { cleanDoc, createDoc, totals } from "@/lib/docs";
import { buildPackageDoc } from "@/lib/package-docs";
import { getDiscounts } from "@/lib/discounts-store";
import { packageBySlug, formatPrice } from "@/lib/service-packages";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/defaults";

export const dynamic = "force-dynamic";

function checkSecret(req) {
  const expected = process.env.GO_QUOTE_SECRET || "";
  const h = req.headers.get("authorization") || "";
  const got = h.toLowerCase().startsWith("bearer ") ? h.slice(7).trim() : "";
  const a = Buffer.from(String(got));
  const b = Buffer.from(String(expected));
  if (!expected || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function monthsLabel(n) {
  const m = Math.round(Number(n) || 0);
  if (m === 12) return "سنة";
  if (m === 24) return "سنتين";
  if (m % 12 === 0) return `${m / 12} سنوات`;
  return `${m} شهراً`;
}

function rewriteTerms(text, supportMonths, hostingMonths, domainMonths) {
  let t = String(text || "");
  if (supportMonths && supportMonths !== 12) {
    t = t.replace(/دعم فني(?: العادي| بأولوية)? لمدة سنة/g, (s) => s.replace("لمدة سنة", `لمدة ${monthsLabel(supportMonths)}`));
    t = t.replace(/ودعم فني لمدة سنة|والدعم الفني لمدة سنة|دعم فني لسنة/g, (s) => s.replace("سنة", monthsLabel(supportMonths)));
  }
  if (hostingMonths && hostingMonths !== 12) {
    t = t.replace(/استضافة(?: مجانية)? لمدة سنة/g, `استضافة مجانية لمدة ${monthsLabel(hostingMonths)}`);
  }
  if (domainMonths && domainMonths !== 12) {
    t = t.replace(/دومين(?: مجاني)? لمدة سنة/g, `دومين مجاني لمدة ${monthsLabel(domainMonths)}`);
  }
  return t;
}

function rewriteTree(value, supportMonths, hostingMonths, domainMonths) {
  if (Array.isArray(value)) return value.map((x) => rewriteTree(x, supportMonths, hostingMonths, domainMonths));
  if (value && typeof value === "object") {
    const o = { ...value };
    for (const k of Object.keys(o)) o[k] = rewriteTree(o[k], supportMonths, hostingMonths, domainMonths);
    return o;
  }
  return typeof value === "string" ? rewriteTerms(value, supportMonths, hostingMonths, domainMonths) : value;
}

function validPayments(list, total) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 12) return null;
  const payments = list.map((p) => ({
    title: String(p?.title || "دفعة").trim().slice(0, 100),
    when: String(p?.when || "").trim().slice(0, 200),
    amount: Math.max(0, Number(p?.amount) || 0),
  }));
  if (payments.some((p) => p.amount <= 0)) return null;
  const sum = payments.reduce((n, p) => n + p.amount, 0);
  if (Math.round(sum) !== Math.round(Number(total) || 0)) return null;
  return payments;
}

export async function POST(req) {
  if (!checkSecret(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const b = await req.json().catch(() => ({}));
  const slug = String(b.packageId || b.slug || "");
  if (!packageBySlug(slug)) return NextResponse.json({ error: "باقة غير معروفة" }, { status: 400 });

  const doc = buildPackageDoc({
    type: "quote",
    slug,
    client: { name: String(b.clientName || "").trim(), phone: String(b.clientPhone || "").trim() },
    notes: String(b.notes || "").trim(),
    validDays: Number(b.validDays) || 15,
    vatRate: Number(b.vatRate) || 0,
    discounts: await getDiscounts(),
  });
  if (!doc) return NextResponse.json({ error: "تعذر بناء العرض" }, { status: 400 });

  if (b.agreedPrice != null && b.agreedPrice !== "" && doc.sections?.[0]) {
    const price = Math.max(0, Number(b.agreedPrice) || 0);
    doc.sections = [{ ...doc.sections[0], price }, ...doc.sections.slice(1)];
    // السعر المتفق عليه يحل محل خصم الباقة (لا يُجمع الخصمان)
    doc.discount = 0;
    doc.discountType = "amount";
    const title = doc.sections[0].title || doc.title;
    doc.intro = `عرض سعر لباقة ${title} بسعر ${formatPrice(price)} ريال، بالمواصفات الكاملة في الملحق.`;
  }

  const t = totals(cleanDoc(doc));
  const payments = validPayments(b.payments, t.total);
  if (!payments) {
    return NextResponse.json({ error: "جدول الدفعات غير صالح: مبالغ موجبة بين 1 و12 دفعة ومجموعها يساوي الإجمالي." }, { status: 400 });
  }
  doc.payments = payments;

  const sections = b.sections && typeof b.sections === "object" ? b.sections : {};
  const extra = [
    { title: "فكرة المشروع", intro: String(sections.projectIdea || "حسب الباقة").slice(0, 800), points: [] },
    { title: "الشاشات المطلوبة", intro: String(sections.screens || "حسب الباقة").slice(0, 800), points: [] },
    { title: "الحركات والتفاعلات", intro: String(sections.interactions || "حسب الباقة").slice(0, 800), points: [] },
  ];
  doc.annex = [...extra, ...(Array.isArray(doc.annex) ? doc.annex : [])];

  const supportMonths = Number(b.supportMonths) || 12;
  const hostingMonths = Number(b.hostingMonths) || 12;
  const domainMonths = Number(b.domainMonths) || 12;
  const adjusted = rewriteTree(doc, supportMonths, hostingMonths, domainMonths);
  adjusted.payments = payments;
  adjusted.status = "sent";

  try {
    const item = await createDoc(cleanDoc(adjusted));
    const c = await getContent();
    const url = `${siteUrl(c)}/doc/${item.token}`;
    return NextResponse.json({
      ok: true,
      id: item.id,
      number: item.number,
      token: item.token,
      url,
      totals: totals(item),
    });
  } catch (e) {
    const msg = e?.message === "DB_NOT_CONNECTED" ? "قاعدة البيانات غير مربوطة" : "تعذر إنشاء العرض";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
