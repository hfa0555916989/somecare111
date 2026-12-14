import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("mobile comparison is stacked cards and the desktop table stays in the page", () => {
  const cmp = read("../app/PackageCompare.js");
  const css = read("../app/globals.css");
  assert.match(cmp, /className="cmp-scroll"/);
  assert.match(cmp, /className="cmp-cards"/);
  assert.match(cmp, /className="cmp-card/);
  assert.match(css, /@media\(max-width:760px\)\{\s*\.cmp-scroll\{display:none\}/);
  assert.match(css, /\.cmp-cards\{display:none\}/);
  assert.match(css, /\.cmp-cards\{display:grid/);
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
    "../app/app-store-development/page.js",
  ]) {
    assert.match(read(file), /AllPackagesButton/, file);
  }
  assert.doesNotMatch(read("../app/HomePage.js"), /قارن كل الباقات والأسعار/);
  assert.doesNotMatch(read("../app/PackageDetail.js"), /كل الباقات والأسعار/);
  assert.match(read("../app/PackageTiers.js"), /allLink && <AllPackagesButton/);
  assert.doesNotMatch(read("../app/SitelinkPage.js"), /allLink/);
});
