import test from "node:test";
import assert from "node:assert/strict";
import { packageBySlug, packageDocParts } from "../lib/service-packages.js";
import { buildPackageDoc } from "../lib/package-docs.js";
import {
  DEC_OFFER_END_ISO,
  DEC_OFFER_ORIGINAL,
  DEC_OFFER_PRICE,
  DEC_OFFER_SLUG,
  DEC_OFFER_START_ISO,
  applyDecemberOfferToParts,
  isDecemberOfferActive,
  packageDocPartsForOffer,
  packageSellPrice,
} from "../lib/december-offer.js";

const start = Date.parse(DEC_OFFER_START_ISO);
const end = Date.parse(DEC_OFFER_END_ISO);

test("the December offer is active only during December 2026 in Asia/Riyadh", () => {
  assert.equal(isDecemberOfferActive(start - 1), false);
  assert.equal(isDecemberOfferActive(start), true);
  assert.equal(isDecemberOfferActive(Date.parse("2026-12-04T13:00:00+03:00")), true);
  assert.equal(isDecemberOfferActive(Date.parse("2026-12-31T23:59:59.999+03:00")), true);
  assert.equal(isDecemberOfferActive(end), false);
  assert.equal(isDecemberOfferActive(Date.parse("2027-01-01T00:00:00+03:00")), false);
});

test("only the basic intro package sells at 230 while the offer is on", () => {
  const intro = packageBySlug("intro-basic");
  const pro = packageBySlug("intro-pro");
  assert.equal(intro.price, DEC_OFFER_ORIGINAL);
  assert.equal(packageSellPrice(intro, start), DEC_OFFER_PRICE);
  assert.equal(packageSellPrice(intro, end), DEC_OFFER_ORIGINAL);
  assert.equal(packageSellPrice(pro, start), pro.price);
  assert.equal(packageSellPrice("store-no-apps", start), packageBySlug("store-no-apps").price);
});

test("quotes and contracts for intro-basic use 230 during December and 2,300 after it", () => {
  const during = packageDocPartsForOffer("intro-basic", {}, start);
  const after = packageDocPartsForOffer("intro-basic", {}, end);
  const official = packageDocParts("intro-basic");
  assert.equal(official.sections[0].price, DEC_OFFER_ORIGINAL);
  assert.equal(during.sections[0].price, DEC_OFFER_PRICE);
  assert.match(during.sections[0].desc, /عرض ديسمبر/);
  assert.match(during.sections[0].desc, /230/);
  assert.equal(after.sections[0].price, DEC_OFFER_ORIGINAL);
  assert.equal(after.sections[0].desc.includes("عرض ديسمبر"), false);

  const quote = applyDecemberOfferToParts(official, start);
  assert.equal(quote.sections[0].price, DEC_OFFER_PRICE);
  const store = packageDocPartsForOffer("store-no-apps", {}, start);
  assert.equal(store.sections[0].price, packageBySlug("store-no-apps").price);
});

test("buildPackageDoc writes the December price into a new intro-basic quote only while the offer is active", () => {
  // buildPackageDoc uses Date.now(); we assert the helper path and the official price stay 2300
  const p = packageBySlug(DEC_OFFER_SLUG);
  assert.equal(p.price, 2300);
  const now = Date.now();
  const expected = isDecemberOfferActive(now) ? 230 : 2300;
  const doc = buildPackageDoc({ type: "quote", slug: "intro-basic", client: { name: "تجربة" } });
  assert.equal(doc.sections[0].price, expected);
  assert.equal(doc.payments.reduce((s, x) => s + x.amount, 0), expected);
  if (expected === 230) {
    assert.match(doc.intro, /230/);
    assert.match(doc.intro, /عرض ديسمبر/);
  } else {
    assert.match(doc.intro, /2,?300/);
    assert.equal(doc.intro.includes("عرض ديسمبر"), false);
  }
});
