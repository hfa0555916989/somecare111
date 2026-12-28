import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, SERVICE_PACKAGES, packageIncluded, packageNotIncluded, resolvePackageRoute } from "../lib/service-packages.js";
import { buildPackageDoc } from "../lib/package-docs.js";

const EMAIL_AR = "ربط إيميل رسمي باسم الشركة";
const EMAIL_EN = "Official company email setup";

test("the 320 SAR individuals package does not include official email, and the companies package does", () => {
  const individuals = resolvePackageRoute("website-basic");
  assert.equal(individuals.pkg.slug, "website-introductory");
  assert.equal(individuals.pkg.price, 320);
  assert.equal(individuals.pkg.cardFeatures.ar.includes(EMAIL_AR), false);
  assert.ok(packageNotIncluded(individuals.pkg, "ar").some((x) => /إيميل رسمي/.test(x)));
  assert.ok(packageNotIncluded(individuals.pkg, "en").some((x) => /email/i.test(x)));

  const companies = resolvePackageRoute("website-company");
  assert.equal(companies.pkg.slug, "website-company");
  assert.equal(companies.pkg.price, 2300);
  assert.ok(companies.pkg.cardFeatures.ar.includes(EMAIL_AR));
  assert.ok(companies.pkg.cardFeatures.en.includes(EMAIL_EN));
  assert.ok(packageIncluded(companies.pkg, "ar").includes(EMAIL_AR));
  assert.ok(packageIncluded(companies.pkg, "en").includes(EMAIL_EN));
});

test("the comparison table marks official email as included only for the companies package", () => {
  const intro = CATEGORIES.find((c) => c.id === "intro");
  const email = intro.compareRows.find((f) => f.ar === "إيميل رسمي باسم الدومين");
  assert.ok(email, "official email is a comparison-table feature");
  assert.deepEqual(email.yes, ["website-company"]);
  const individuals = SERVICE_PACKAGES.find((p) => p.slug === "website-introductory");
  const companies = SERVICE_PACKAGES.find((p) => p.slug === "website-company");
  assert.equal(email.yes.includes(individuals.slug), false);
  assert.equal(email.yes.includes(companies.slug), true);
});

test("quotes and contracts list official email as excluded for individuals and included for companies", () => {
  const individuals = buildPackageDoc({ type: "quote", slug: "website-introductory", client: { name: "تجربة" } });
  const missing = individuals.annex.find((a) => a.title === "غير مشمول في الباقة").points.join("\n");
  assert.match(missing, /إيميل رسمي/);
  const companies = buildPackageDoc({ type: "quote", slug: "website-company", client: { name: "تجربة" } });
  const included = companies.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n");
  assert.match(included, /إيميل رسمي/);
  const contract = buildPackageDoc({ type: "contract", slug: "website-company", client: { name: "تجربة" } });
  assert.match(contract.terms.join("\n"), /ربط إيميل رسمي/);
});
