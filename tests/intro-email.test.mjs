import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, SERVICE_PACKAGES, packageForDoc, packageIncluded, packageNotIncluded, resolvePackageRoute } from "../lib/service-packages.js";
import { buildPackageDoc } from "../lib/package-docs.js";

test("the professional package includes one official email", () => {
  const pro = resolvePackageRoute("website-official-pro");
  assert.equal(pro.pkg.slug, "website-official-pro");
  assert.equal(pro.pkg.price, 4800);
  assert.ok(pro.pkg.cardFeatures.ar.includes("إيميل رسمي واحد للشركة"));
  assert.ok(pro.pkg.cardFeatures.en.includes("1 official company email"));
  assert.ok(packageIncluded(pro.pkg, "ar").includes("إيميل رسمي واحد للشركة"));
  assert.ok(packageIncluded(pro.pkg, "en").includes("1 official company email"));
});

test("the premium package includes up to five official emails", () => {
  const premium = resolvePackageRoute("website-premium");
  assert.equal(premium.pkg.slug, "website-premium");
  assert.equal(premium.pkg.price, 7300);
  assert.ok(premium.pkg.cardFeatures.ar.includes("حتى 5 إيميلات رسمية للشركة"));
  assert.ok(packageIncluded(premium.pkg, "ar").some((x) => /5 إيميلات/.test(x)));
});

test("legacy website-basic now resolves to the premium package", () => {
  const basic = resolvePackageRoute("website-basic");
  assert.equal(basic.pkg.slug, "website-premium");
  assert.equal(basic.pkg.price, 7300);
});

test("official email is listed on both live package specifications", () => {
  const intro = CATEGORIES.find((c) => c.id === "intro");
  const email = intro.compareRows.find((f) => f.ar === "إيميل رسمي باسم الدومين");
  assert.ok(email, "official email is a package specification");
  assert.equal(email.values["website-official-pro"][0], "إيميل رسمي واحد");
  assert.equal(email.values["website-premium"][0], "حتى 5 إيميلات رسمية");
  assert.equal(SERVICE_PACKAGES.length, 2);
});

test("saved individuals quotes still list official email as excluded, and saved companies quotes include it", () => {
  const individuals = packageForDoc("website-introductory");
  assert.equal(individuals.price, 320);
  assert.ok(packageNotIncluded(individuals, "ar").some((x) => /إيميل رسمي/.test(x)));
  const quote = buildPackageDoc({ type: "quote", slug: "website-introductory", client: { name: "تجربة" } });
  const missing = quote.annex.find((a) => a.title === "غير مشمول في الباقة").points.join("\n");
  assert.match(missing, /إيميل رسمي/);
  const companies = buildPackageDoc({ type: "quote", slug: "website-company", client: { name: "تجربة" } });
  assert.equal(companies.sections[0].price, 2300);
  const included = companies.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n");
  assert.match(included, /إيميل رسمي/);
  const contract = buildPackageDoc({ type: "contract", slug: "website-company", client: { name: "تجربة" } });
  assert.match(contract.terms.join("\n"), /ربط إيميل رسمي|إيميل رسمي/);
});

test("a new professional quote uses 4,800 and official website wording", () => {
  const quote = buildPackageDoc({ type: "quote", slug: "website-official-pro", client: { name: "تجربة" } });
  assert.equal(quote.sections[0].price, 4800);
  assert.match(quote.sections[0].title, /الاحترافية/);
  assert.doesNotMatch(JSON.stringify(quote), /موقع تعريفي/);
  const premium = buildPackageDoc({ type: "quote", slug: "website-premium", client: { name: "تجربة" } });
  assert.equal(premium.sections[0].price, 7300);
  assert.match(premium.sections[0].title, /المميزة/);
});
