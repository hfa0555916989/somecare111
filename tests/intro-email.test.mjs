import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, SERVICE_PACKAGES, packageForDoc, packageIncluded, packageNotIncluded, resolvePackageRoute } from "../lib/service-packages.js";
import { buildPackageDoc } from "../lib/package-docs.js";

test("the launch package includes an official email", () => {
  const launch = resolvePackageRoute("launch");
  assert.equal(launch.pkg.slug, "launch");
  assert.equal(launch.pkg.price, 320);
  assert.ok(launch.pkg.cardFeatures.ar.some((x) => /إيميل رسمي/.test(x)));
  assert.ok(launch.pkg.cardFeatures.en.some((x) => /official email/i.test(x)));
});

test("legacy website-basic now resolves to the launch package", () => {
  const basic = resolvePackageRoute("website-basic");
  assert.equal(basic.pkg.slug, "launch");
  assert.equal(basic.pkg.price, 320);
});

test("the live package list is the launch package only", () => {
  assert.equal(SERVICE_PACKAGES.length, 1);
  assert.equal(SERVICE_PACKAGES[0].price, 320);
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

test("a new launch quote uses 320 and the launch package wording", () => {
  const quote = buildPackageDoc({ type: "quote", slug: "launch", client: { name: "تجربة" } });
  assert.equal(quote.sections[0].price, 320);
  assert.match(quote.sections[0].title, /الانطلاقة/);
  assert.doesNotMatch(JSON.stringify(quote), /موقع تعريفي|4,800|7,300/);
});
