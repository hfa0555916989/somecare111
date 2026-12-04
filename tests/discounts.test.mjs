import test from "node:test";
import assert from "node:assert/strict";
import { SERVICE_PACKAGES } from "../lib/service-packages.js";
import { activeDiscount, cleanDiscounts, percentPrice, validateDiscountItem, anyActiveDiscount, EMPTY_DISCOUNTS, isDiscountable } from "../lib/discounts.js";
import { packageSellPrice, priceStates, packageDocPartsForOffer, DEC_OFFER_PRICE } from "../lib/december-offer.js";
import { buildPackageDoc } from "../lib/package-docs.js";

const listPrice = (slug) => (isDiscountable(slug) ? SERVICE_PACKAGES.find((p) => p.slug === slug)?.price || 0 : 0);
const all80 = () => {
  const items = {};
  for (const p of SERVICE_PACKAGES) items[p.slug] = { on: true, mode: "percent", percent: 80, label: "خصم 80%" };
  return cleanDiscounts({ enabled: true, items }, listPrice);
};
const DEC = Date.parse("2026-12-10T12:00:00+03:00");
const JAN = Date.parse("2027-01-05T12:00:00+03:00");

test("validation: price must be > 0 and < list; percent 1..99", () => {
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 0 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 1000 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 1200 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "price", price: 999 }, 1000), "");
  assert.equal(validateDiscountItem({ on: true, mode: "percent", percent: 100 }, 1000) !== "", true);
  assert.equal(validateDiscountItem({ on: true, mode: "percent", percent: 80 }, 1000), "");
  assert.equal(percentPrice(8500, 80), 1700);
  assert.equal(percentPrice(11300, 80), 2260);
});

test("global switch off and per-package off give no discount", () => {
  const d = all80();
  assert.equal(activeDiscount("store-no-apps", 8500, { ...d, enabled: false }), null);
  d.items["store-no-apps"].on = false;
  assert.equal(activeDiscount("store-no-apps", 8500, d), null);
  assert.equal(anyActiveDiscount(EMPTY_DISCOUNTS, listPrice), false);
});

test("expired discount is off, end date is inclusive in Riyadh time", () => {
  const d = cleanDiscounts({ enabled: true, items: { "store-no-apps": { on: true, mode: "price", price: 1700, endDate: "2026-12-31" } } }, listPrice);
  assert.equal(activeDiscount("store-no-apps", 8500, d, Date.parse("2026-12-31T23:30:00+03:00")).price, 1700);
  assert.equal(activeDiscount("store-no-apps", 8500, d, Date.parse("2027-01-01T00:10:00+03:00")), null);
});

test("80% on every non-support package; support packages never discounted", () => {
  const d = all80();
  for (const p of SERVICE_PACKAGES) {
    if (p.cat === "support") {
      assert.equal(d.items[p.slug], undefined);
      assert.equal(packageSellPrice(p, JAN, d), p.price);
    } else if (p.slug !== "intro-basic") {
      assert.equal(packageSellPrice(p, DEC, d), Math.round(p.price * 0.2));
    }
  }
  assert.equal(packageSellPrice("support-basic", DEC, d), 1800);
});

test("intro-basic: December price wins (230) during December, 460 after", () => {
  const d = all80();
  assert.equal(packageSellPrice("intro-basic", DEC, d), DEC_OFFER_PRICE);
  assert.equal(packageSellPrice("intro-basic", JAN, d), 460);
  const st = priceStates("intro-basic", d, DEC);
  assert.equal(st.regular.price, 460);
  assert.equal(st.sale.price, 230);
  // no discounts: unchanged December behaviour
  assert.equal(packageSellPrice("intro-basic", DEC), 230);
  assert.equal(packageSellPrice("intro-basic", JAN), 2300);
});

test("a lower admin price beats December", () => {
  const d = cleanDiscounts({ enabled: true, items: { "intro-basic": { on: true, mode: "price", price: 100 } } }, listPrice);
  assert.equal(packageSellPrice("intro-basic", DEC, d), 100);
  assert.equal(priceStates("intro-basic", d, DEC).sale, null);
});

test("new package quote shows list price, discount line and discounted total", () => {
  const d = all80();
  const doc = buildPackageDoc({ type: "quote", slug: "store-no-apps", client: { name: "تجربة" }, discounts: d });
  assert.equal(doc.sections[0].price, 8500);
  assert.equal(doc.discount, 6800);
  assert.equal(doc.discountType, "amount");
  assert.equal(doc.payments.reduce((s, x) => s + x.amount, 0), 1700);
  const none = buildPackageDoc({ type: "quote", slug: "store-no-apps", client: { name: "تجربة" } });
  assert.equal(none.discount, 0);
  assert.equal(none.payments.reduce((s, x) => s + x.amount, 0), 8500);
  const parts = packageDocPartsForOffer("service-basic", {}, DEC, d);
  assert.equal(parts.discount.price, 2260);
});
