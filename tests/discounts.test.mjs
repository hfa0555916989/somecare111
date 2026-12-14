import test from "node:test";
import assert from "node:assert/strict";
import { SERVICE_PACKAGES } from "../lib/service-packages.js";
import { activeDiscount, cleanDiscounts, percentPrice, validateDiscountItem, anyActiveDiscount, EMPTY_DISCOUNTS, isDiscountable } from "../lib/discounts.js";
import { packageSellPrice, priceStates, packageDocPartsForOffer } from "../lib/package-offers.js";
import { buildPackageDoc } from "../lib/package-docs.js";

const listPrice = (slug) => (isDiscountable(slug) ? SERVICE_PACKAGES.find((p) => p.slug === slug)?.price || 0 : 0);
const all80 = () => {
  const items = {};
  for (const p of SERVICE_PACKAGES) items[p.slug] = { on: true, mode: "percent", percent: 80, label: "خصم 80%" };
  return cleanDiscounts({ enabled: true, items }, listPrice);
};
const NOW = Date.parse("2026-12-10T12:00:00+03:00");

test("validation: price must be > 0 and < list; percent 1..99", () => {
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 0 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 1000 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 1200 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 999 }, 1000), "");
  assert.equal(validateDiscountItem({ on: true, mode: "percent", percent: 100 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "percent", percent: 80 }, 1000), "");
  assert.equal(percentPrice(850, 80), 170);
  assert.equal(percentPrice(1700, 80), 340);
});

test("global switch off and per-package off give no discount", () => {
  const d = all80();
  assert.equal(activeDiscount("store-starter", 8500, { ...d, enabled: false }), null);
  d.items["store-starter"].on = false;
  assert.equal(activeDiscount("store-starter", 8500, d), null);
  assert.equal(anyActiveDiscount(EMPTY_DISCOUNTS, listPrice), false);
});

test("expired discount is off, end date is inclusive in Riyadh time", () => {
  const d = cleanDiscounts({ enabled: true, items: { "store-starter": { on: true, mode: "price", price: 980, endDate: "2026-12-31" } } }, listPrice);
  assert.equal(activeDiscount("store-starter", 8500, d, Date.parse("2026-12-31T23:30:00+03:00")).price, 980);
  assert.equal(activeDiscount("store-starter", 8500, d, Date.parse("2027-01-01T00:10:00+03:00")), null);
});

test("regular prices apply with no discounts, and there is no December price", () => {
  assert.equal(packageSellPrice("website-basic", NOW), 4900);
  assert.equal(packageSellPrice("store-starter", NOW), 8500);
  assert.equal(packageSellPrice("service-app-basic", NOW), 10900);
  assert.equal(packageSellPrice("systems-basic", NOW), 7900);
  assert.equal(priceStates("website-basic", null, NOW).sale, null);
  assert.equal(priceStates("website-basic", null, NOW).regular.price, 4900);
});

test("support packages are never discounted, others follow the admin switch", () => {
  const d = all80();
  for (const p of SERVICE_PACKAGES) {
    if (p.cat === "support" || p.plan === "annual") {
      assert.equal(d.items[p.slug], undefined);
      assert.equal(packageSellPrice(p, NOW, d), p.price);
    } else {
      assert.equal(packageSellPrice(p, NOW, d), Math.round(p.price * 0.2));
      assert.equal(packageSellPrice(p, NOW, { ...d, enabled: false }), p.price);
    }
  }
});

test("a new package quote shows the list price, then the discount only when one is enabled", () => {
  const d = all80();
  const doc = buildPackageDoc({ type: "quote", slug: "store-starter", client: { name: "تجربة" }, discounts: d });
  assert.equal(doc.sections[0].price, 8500);
  assert.equal(doc.discount, 6800);
  assert.equal(doc.payments.reduce((s, x) => s + x.amount, 0), 1700);
  const none = buildPackageDoc({ type: "quote", slug: "store-starter", client: { name: "تجربة" } });
  assert.equal(none.discount, 0);
  assert.equal(none.payments.reduce((s, x) => s + x.amount, 0), 8500);
  const parts = packageDocPartsForOffer("service-app-basic", {}, NOW, d);
  assert.equal(parts.discount.price, 2180);
});
