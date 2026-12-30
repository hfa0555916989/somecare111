import test from "node:test";
import assert from "node:assert/strict";
import { INTRO_ADDONS, REMOVED_PACKAGE_SLUGS, LOCAL_HOSTING_ADDON, RETIRED_PACKAGES, SERVICE_PACKAGES, isAnnualPlan, isYearly, packageBySlug, packageForDoc, packagesIn, resolvePackageRoute, packageWaHref } from "../lib/service-packages.js";
import { buildPackageDoc, durationHeading } from "../lib/package-docs.js";
import { paymentPlan } from "../lib/quote-defaults.js";
import { isDiscountable } from "../lib/discounts.js";

const company = packageForDoc("website-companies");

test("two official website packages are offered: Professional 4,800 and Premium 7,300", () => {
  assert.deepEqual(SERVICE_PACKAGES.map((p) => [p.slug, p.price]), [["website-official-pro", 4800], ["website-premium", 7300]]);
  const [pro, premium] = SERVICE_PACKAGES;
  assert.equal(pro.featured, undefined);
  assert.equal(premium.featured, true);
  assert.deepEqual(premium.badge, ["الأكثر طلباً للشركات", "Most chosen by companies"]);
  assert.equal(pro.cardFeatures.ar.length, pro.cardFeatures.en.length);
  assert.equal(premium.cardFeatures.ar.length, premium.cardFeatures.en.length);
  assert.equal(SERVICE_PACKAGES.some((p) => p.slug === "website-comprehensive"), false);
  assert.equal(SERVICE_PACKAGES.some((p) => p.slug === "website-introductory"), false);
  assert.equal(SERVICE_PACKAGES.some((p) => p.slug === "website-company"), false);
  assert.deepEqual(INTRO_ADDONS, []);
  assert.equal(packageWaHref(pro, "ar"), "https://wa.me/966555916989?text=" + encodeURIComponent("السلام عليكم، أرغب في الباقة الاحترافية (4,800 ريال)"));
  assert.equal(packageWaHref(pro, "en"), "https://wa.me/966555916989?text=" + encodeURIComponent("Hello, I would like the Professional Package (4,800 SAR)"));
  assert.equal(packageWaHref(premium, "ar"), "https://wa.me/966555916989?text=" + encodeURIComponent("السلام عليكم، أرغب في الباقة المميزة (7,300 ريال)"));
  assert.equal(packageWaHref(premium, "en"), "https://wa.me/966555916989?text=" + encodeURIComponent("Hello, I would like the Premium Package (7,300 SAR)"));
  const liveCopy = JSON.stringify(SERVICE_PACKAGES);
  assert.doesNotMatch(liveCopy, /موقع تعريفي|introductory website/i);
});

test("the removed Companies package stays readable for saved documents and its link is not routable as a package", () => {
  assert.equal(packageForDoc("website-company").price, 2300);
  assert.equal(packageBySlug("website-company"), null);
  assert.equal(REMOVED_PACKAGE_SLUGS.has("website-company"), true);
  assert.equal(resolvePackageRoute("website-company"), null);
});

test("the removed Individuals package stays readable for saved documents and its link is not routable as a package", () => {
  assert.equal(packageForDoc("website-introductory").price, 320);
  assert.equal(packageBySlug("website-introductory"), null);
  assert.equal(REMOVED_PACKAGE_SLUGS.has("website-introductory"), true);
  assert.equal(resolvePackageRoute("website-introductory"), null);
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

test("the retired Large Companies package is still readable for saved documents and its link points to the premium package", () => {
  assert.equal(packageForDoc("website-comprehensive").price, 65900);
  assert.equal(packageBySlug("website-comprehensive"), null);
  assert.equal(resolvePackageRoute("website-comprehensive").pkg.slug, "website-premium");
});

test("retired website-pro stays readable at 7,900 and is not the live Professional package", () => {
  assert.equal(packageForDoc("website-pro").price, 7900);
  assert.equal(packageBySlug("website-pro"), null);
  assert.equal(resolvePackageRoute("website-pro").pkg.slug, "website-premium");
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

test("packagesIn intro returns both live packages", () => {
  assert.deepEqual(packagesIn("intro").map((p) => p.slug), ["website-official-pro", "website-premium"]);
});
