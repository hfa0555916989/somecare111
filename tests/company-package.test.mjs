import test from "node:test";
import assert from "node:assert/strict";
import { INTRO_ADDONS, LOCAL_HOSTING_ADDON, RETIRED_PACKAGES, SERVICE_PACKAGES, isAnnualPlan, isYearly, packageBySlug, packageForDoc, packagesIn } from "../lib/service-packages.js";
import { buildPackageDoc, durationHeading } from "../lib/package-docs.js";
import { paymentPlan } from "../lib/quote-defaults.js";
import { isDiscountable } from "../lib/discounts.js";

const company = packageForDoc("website-companies");

test("five website packages are offered: 2,300, 3,900, 4,800, 6,500 and 65,900", () => {
  assert.deepEqual(SERVICE_PACKAGES.map((p) => [p.slug, p.price]), [["website-arabic", 2300], ["website-business", 3900], ["website-professional", 4800], ["website-integrated", 6500], ["website-comprehensive", 65900]]);
  const [basic, business, pro, complete, full] = SERVICE_PACKAGES;
  assert.equal(pro.featured, true);
  assert.equal(SERVICE_PACKAGES.filter((p) => p.featured).length, 1);
  assert.deepEqual(basic.cardFeatures.ar, [
    "موقع رسمي باللغة العربية",
    "لوحة تحكم لإدارة الموقع",
    "استضافة مجانية",
    "زر واتساب للتواصل المباشر",
    "تسليم أولي خلال ساعات بعد استلام المحتوى",
  ]);
  assert.equal(basic.hosting[0], "استضافة مجانية");
  assert.equal(basic.languages[0], "عربي فقط");
  assert.ok(business.cardFeatures.ar.includes("ضبط SEO وربط قوقل"));
  assert.ok(pro.cardFeatures.ar.includes("دعم فني مجاني لمدة سنة"));
  assert.ok(pro.cardFeatures.ar.includes("3 تعديلات بعد التسليم"));
  assert.ok(complete.cardFeatures.ar.some((f) => /بريد إلكتروني رسمي داخل لوحة التحكم/.test(f)));
  assert.ok(complete.cardFeatures.ar.some((f) => /استضافة محلية ونطاق سعودي/.test(f)));
  assert.ok(full.cardFeatures.ar.some((f) => /20 تعديلاً على التصميم/.test(f)));
  assert.ok(full.cardFeatures.ar.some((f) => /حسابات موظفين/.test(f)));
  assert.ok(full.cardFeatures.ar.some((f) => /تتبع الإعلانات/.test(f)));
  for (const p of SERVICE_PACKAGES) assert.equal(p.cardFeatures.ar.length, p.cardFeatures.en.length);
  assert.deepEqual(INTRO_ADDONS, []);
});

test("company package is annual, 32,000, and not discountable", () => {
  assert.equal(company.price, 32000);
  assert.equal(company.plan, "annual");
  assert.equal(isAnnualPlan(company), true);
  assert.equal(isYearly(company), true);
  assert.equal(isYearly("website-basic"), false);
  assert.equal(isDiscountable("website-companies"), false);
  assert.equal(isDiscountable("website-advanced"), true);
  assert.deepEqual(company.cardFeatures.ar, [
    "تصميم وبناء الموقع بكل مميزات الباقة المتقدمة",
    "دعم فني بأولوية ورد سريع",
    "3 تعديلات شهرياً",
    "إحصائيات متقدمة وتقرير شهري مع توصيات",
    "حماية ونسخ احتياطي ومتابعة دائمة",
  ]);
  assert.match(company.extraNote.ar, /4,500 ريال سنوياً/);
  assert.equal(company.included.ar.includes("دومين لمدة سنة"), false);
  assert.equal(company.included.ar.includes("استضافة الموقع لمدة سنة"), false);
  assert.equal(company.notIncluded.ar[0], "الدومين والاستضافة المحلية والبريد الرسمي (متاحة كإضافة بـ 4,500 ريال سنوياً)");
  assert.equal(LOCAL_HOSTING_ADDON.price, 4500);
  assert.equal(RETIRED_PACKAGES.filter((p) => p.slug === "website-companies").length, 1);
  assert.equal(SERVICE_PACKAGES.some((p) => p.slug === "website-companies"), false);
});

test("quote, contract and invoice copy keep a one-year term and a single upfront payment", () => {
  const quote = buildPackageDoc({ type: "quote", slug: "website-companies", client: { name: "شركة النور", project: "موقع النور" } });
  assert.equal(quote.title, "باقة الشركات");
  assert.equal(quote.sections[0].price, 32000);
  assert.equal(quote.sections.length, 1);
  assert.match(quote.duration, /سنة/);
  assert.equal(durationHeading(quote), "مدة الباقة");
  assert.equal(quote.payments.length, 1);
  assert.equal(quote.payments[0].amount, 32000);
  assert.match(quote.payments[0].when, /بلا خيار شهري/);
  assert.match(quote.intro, /سنوياً/);
  assert.doesNotMatch(quote.intro, /مرة واحدة|خصم|شهريًا|شهرياً/);
  assert.match(quote.intro, /بلا خيار شهري/);
  assert.match(quote.sections[0].desc, /14 يوماً/);
  assert.match(quote.sections[0].note, /مدة الباقة/);
  assert.ok(quote.terms.some((t) => /مدة الباقة/.test(t) && /لا تغيّر مدة الباقة/.test(t)));
  assert.equal(quote.discount, 0);
  const included = quote.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n");
  const missing = quote.annex.find((a) => a.title === "غير مشمول في الباقة").points.join("\n");
  assert.doesNotMatch(included, /دومين|استضافة/);
  assert.match(missing, /الدومين والاستضافة المحلية والبريد الرسمي \(متاحة كإضافة بـ 4,500 ريال سنوياً\)/);

  const contract = buildPackageDoc({ type: "contract", slug: "website-companies", client: { name: "شركة النور", project: "موقع النور" } });
  assert.doesNotMatch(contract.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n"), /دومين|استضافة/);
  assert.equal(durationHeading(contract), "مدة الباقة");
  assert.match(contract.terms.join("\n"), /لمدة سنة/);
  assert.match(contract.terms.join("\n"), /مدة التسليم لا تغيّر مدة الباقة/);
  assert.doesNotMatch(contract.terms.join("\n"), /يتوقف المتجر/);
  assert.equal(contract.payments[0].amount, 32000);

  const invoice = { ...quote, type: "invoice", payments: [], vatRate: 0 };
  assert.equal(durationHeading(invoice), "مدة الباقة");
  assert.match(invoice.sections[0].note, /سنة/);
  assert.match(invoice.recurring[0], /لا يوجد دفع شهري/);
});

test("local hosting add-on is a 4,500 yearly line and the year is still paid upfront", () => {
  const quote = buildPackageDoc({ type: "quote", slug: "website-companies", client: { name: "شركة النور" }, addon: true });
  assert.equal(quote.sections.length, 2);
  assert.equal(quote.sections[1].title, "الدومين والاستضافة المحلية والبريد الرسمي");
  assert.equal(quote.sections[1].price, 4500);
  assert.equal(quote.payments.length, 1);
  assert.equal(quote.payments[0].amount, 36500);
  assert.match(quote.recurring[0], /36,500/);
  assert.equal(paymentPlan(quote)[0].amount, 36500);
  assert.equal(paymentPlan(quote).length, 1);
  const included = quote.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n");
  const notIncluded = quote.annex.find((a) => a.title === "غير مشمول في الباقة").points.join("\n");
  assert.doesNotMatch(included, /دومين|استضافة/);
  assert.doesNotMatch(notIncluded, /الدومين والاستضافة المحلية/);
});
