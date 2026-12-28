import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("the two-package comparison table is not shown when only one package remains", () => {
  const cmp = read("../app/PackageCompare.js");
  const packages = read("../app/lumen/LumenPackages.js");
  const detail = read("../app/PackageDetail.js");
  assert.match(cmp, /list\.length < 2/);
  assert.doesNotMatch(packages, /PackageCompare/);
  assert.doesNotMatch(detail, /PackageCompare/);
  assert.doesNotMatch(cmp, /باقة الأفراد/);
  assert.doesNotMatch(cmp, /Individuals package/);
});

test("every package surface links to the packages page with a real button", () => {
  const btn = read("../app/AllPackagesButton.js");
  assert.match(btn, /عرض كل الباقات/);
  assert.match(btn, /View all packages/);
  assert.match(btn, /className="btn pk-all-btn"/);
  assert.match(btn, /\/packages/);
  for (const file of [
    "../app/HomePage.js",
    "../app/PackageDetail.js",
    "../app/PackageTiers.js",
    "../app/PriceAddendum.js",
    "../app/StorePage.js",
    "../app/IntroLanding.js",
  ]) {
    assert.match(read(file), /AllPackagesButton/, file);
  }
  assert.doesNotMatch(read("../app/HomePage.js"), /قارن كل الباقات والأسعار/);
  assert.doesNotMatch(read("../app/PackageDetail.js"), /كل الباقات والأسعار/);
  assert.match(read("../app/PackageTiers.js"), /allLink && <AllPackagesButton/);
  assert.doesNotMatch(read("../app/SitelinkPage.js"), /allLink/);
});
