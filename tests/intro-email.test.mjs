import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, SERVICE_PACKAGES, packageForDoc, packageIncluded, packageNotIncluded, resolvePackageRoute } from "../lib/service-packages.js";
import { buildPackageDoc } from "../lib/package-docs.js";

const EMAIL_AR = "ربط إيميل رسمي باسم الشركة";
const EMAIL_EN = "Official company email setup";

test("the companies package includes official email", () => {
  const companies = resolvePackageRoute("website-company");
  assert.equal(companies.pkg.slug, "website-company");
  assert.equal(companies.pkg.price, 2300);
  assert.ok(companies.pkg.cardFeatures.ar.includes(EMAIL_AR));
  assert.ok(companies.pkg.cardFeatures.en.includes(EMAIL_EN));
  assert.ok(packageIncluded(companies.pkg, "ar").includes(EMAIL_AR));
  assert.ok(packageIncluded(companies.pkg, "en").includes(EMAIL_EN));
});

test("legacy website-basic now resolves to the companies package", () => {
  const basic = resolvePackageRoute("website-basic");
  assert.equal(basic.pkg.slug, "website-company");
  assert.equal(basic.pkg.price, 2300);
});

test("official email is listed on the companies package specifications", () => {
  const intro = CATEGORIES.find((c) => c.id === "intro");
  const email = intro.compareRows.find((f) => f.ar === "إيميل رسمي باسم الدومين");
  assert.ok(email, "official email is a package specification");
  assert.deepEqual(email.yes, ["website-company"]);
  const companies = SERVICE_PACKAGES.find((p) => p.slug === "website-company");
  assert.equal(email.yes.includes(companies.slug), true);
});

test("saved individuals quotes still list official email as excluded, and companies quotes include it", () => {
  const individuals = packageForDoc("website-introductory");
  assert.equal(individuals.price, 320);
  assert.ok(packageNotIncluded(individuals, "ar").some((x) => /إيميل رسمي/.test(x)));
  const quote = buildPackageDoc({ type: "quote", slug: "website-introductory", client: { name: "تجربة" } });
  const missing = quote.annex.find((a) => a.title === "غير مشمول في الباقة").points.join("\n");
  assert.match(missing, /إيميل رسمي/);
  const companies = buildPackageDoc({ type: "quote", slug: "website-company", client: { name: "تجربة" } });
  const included = companies.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n");
  assert.match(included, /إيميل رسمي/);
  const contract = buildPackageDoc({ type: "contract", slug: "website-company", client: { name: "تجربة" } });
  assert.match(contract.terms.join("\n"), /ربط إيميل رسمي/);
});
