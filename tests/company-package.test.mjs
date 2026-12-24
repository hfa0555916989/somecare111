import test from "node:test";
import assert from "node:assert/strict";
import { INTRO_ADDONS, REMOVED_PACKAGE_SLUGS, LOCAL_HOSTING_ADDON, RETIRED_PACKAGES, SERVICE_PACKAGES, isAnnualPlan, isYearly, packageBySlug, packageForDoc, packagesIn, resolvePackageRoute } from "../lib/service-packages.js";
import { buildPackageDoc, durationHeading } from "../lib/package-docs.js";
import { paymentPlan } from "../lib/quote-defaults.js";
import { isDiscountable } from "../lib/discounts.js";

const company = packageForDoc("website-companies");

test("one all-inclusive introductory website package is offered: 320 SAR", () => {
  assert.deepEqual(SERVICE_PACKAGES.map((p) => [p.slug, p.price]), [["website-introductory", 320]]);
  const [pkg] = SERVICE_PACKAGES;
  assert.equal(pkg.featured, true);
  assert.deepEqual(pkg.cardFeatures.ar, ["موقع تعريفي عربي وإنجليزي", "لوحة تحكم", "تهيئة محركات البحث (SEO)", "شامل الاستضافة والدومين لأول سنة", "ربط إيميل رسمي"]);
  assert.equal(pkg.cardFeatures.ar.length, pkg.cardFeatures.en.length);
  assert.equal(SERVICE_PACKAGES.some((p) => p.slug === "website-comprehensive"), false);
  assert.deepEqual(INTRO_ADDONS, []);
});

test("the removed Professional and Complete packages stay readable for saved documents and their links are not routable as packages", () => {
  assert.equal(packageForDoc("website-professional").price, 3900);
  assert.equal(packageForDoc("website-integrated").price, 4800);
  assert.equal(packageBySlug("website-professional"), null);
  assert.equal(packageBySlug("website-integrated"), null);
  assert.equal(REMOVED_PACKAGE_SLUGS.has("website-professional"), true);
  assert.equal(REMOVED_PACKAGE_SLUGS.has("website-integrated"), true);
});

test("the removed Basic and Business packages stay readable for saved documents", () => {
  assert.equal(packageForDoc("website-arabic").price, 1500);
  assert.equal(packageForDoc("website-business").price, 2300);
  assert.equal(packageBySlug("website-arabic"), null);
  assert.equal(resolvePackageRoute("website-arabic"), null);
});

test("the retired Large Companies package is still readable for saved documents and its link points to the current package", () => {
  assert.equal(packageForDoc("website-comprehensive").price, 65900);
  assert.equal(packageBySlug("website-comprehensive"), null);
  assert.equal(resolvePackageRoute("website-comprehensive").pkg.slug, "website-introductory");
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
