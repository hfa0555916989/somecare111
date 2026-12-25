import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, SERVICE_PACKAGES, packageIncluded, packageNotIncluded, resolvePackageRoute } from "../lib/service-packages.js";
import { buildPackageDoc } from "../lib/package-docs.js";

const EMAIL_AR = "ربط إيميل رسمي";
const EMAIL_EN = "Official email connection";

test("the 320 SAR package includes official email on the live website-basic route", () => {
  const route = resolvePackageRoute("website-basic");
  assert.equal(route.pkg.slug, "website-introductory");
  assert.equal(route.pkg.price, 320);
  assert.ok(route.pkg.cardFeatures.ar.includes(EMAIL_AR));
  assert.ok(route.pkg.cardFeatures.en.includes(EMAIL_EN));
  assert.ok(packageIncluded(route.pkg, "ar").includes(EMAIL_AR));
  assert.ok(packageIncluded(route.pkg, "en").includes(EMAIL_EN));
  assert.equal(packageNotIncluded(route.pkg, "ar").some((x) => /إيميل|بريد/.test(x)), false);
  assert.equal(packageNotIncluded(route.pkg, "en").some((x) => /email/i.test(x)), false);
});

test("the comparison table marks official email as included for the 320 SAR package", () => {
  const intro = CATEGORIES.find((c) => c.id === "intro");
  const email = intro.features.find((f) => f[1] === EMAIL_AR);
  assert.ok(email, "official email is a comparison-table feature");
  assert.equal(email[0], 0);
  assert.equal(email[2], EMAIL_EN);
  const [pkg] = SERVICE_PACKAGES;
  assert.equal(pkg.slug, "website-introductory");
  assert.ok(pkg.level >= email[0], "the 320 SAR package level includes official email");
});

test("quotes and contracts for the 320 SAR package list official email as included", () => {
  const quote = buildPackageDoc({ type: "quote", slug: "website-introductory", client: { name: "تجربة" } });
  const included = quote.annex.find((a) => a.title === "مشمول في الباقة").points.join("\n");
  const missing = quote.annex.find((a) => a.title === "غير مشمول في الباقة").points.join("\n");
  assert.match(included, /ربط إيميل رسمي/);
  assert.doesNotMatch(missing, /إيميل|بريد رسمي/);
  const contract = buildPackageDoc({ type: "contract", slug: "website-introductory", client: { name: "تجربة" } });
  assert.match(contract.terms.join("\n"), /ربط إيميل رسمي/);
});
