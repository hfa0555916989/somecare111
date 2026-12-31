import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PREMIUM_LANDING, premiumLanding } from "../lib/premium-landing.js";
import { SERVICE_PACKAGES, packageBySlug, packageWaHref } from "../lib/service-packages.js";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("premium landing copy stays on the 7,300 SAR package and names the search phrases naturally", () => {
  const premium = packageBySlug("website-premium");
  assert.equal(premium.price, 7300);
  assert.deepEqual(SERVICE_PACKAGES.map((p) => [p.slug, p.price]), [["website-official-pro", 4800], ["website-premium", 7300]]);
  assert.equal(packageWaHref(premium, "ar"), "https://wa.me/966555916989?text=" + encodeURIComponent("السلام عليكم، أرغب في الباقة المميزة (7,300 ريال)"));

  const ar = premiumLanding("ar");
  const en = premiumLanding("en");
  assert.equal(ar, PREMIUM_LANDING.ar);
  assert.match(ar.title, /شركة تصميم مواقع/);
  assert.match(ar.title, /تصميم موقع شركة/);
  assert.match(ar.title, /7,300/);
  assert.match(ar.description, /موقع تعريفي للشركات/);
  assert.match(ar.description, /الرياض/);
  assert.equal(ar.h1, "تصميم موقع شركة");
  assert.equal(ar.blocks[0].h2, "موقع تعريفي للشركات");
  assert.match(ar.blocks.map((b) => b.h2 + " " + b.text).join(" "), /شركة تصميم مواقع/);
  assert.match(ar.blocks[1].text, /الرياض/);
  assert.match(ar.blocks[1].text, /المملكة العربية السعودية/);
  assert.doesNotMatch(JSON.stringify(ar), /نحن أفضل|أفضل شركة في/);
  assert.match(en.title, /company website design/i);
  assert.match(en.h1, /Company website design/);
  assert.match(en.blocks[1].text, /Riyadh/);
  assert.match(en.blocks[1].text, /Saudi Arabia/);
});

test("only the premium package page uses the landing copy, and tracking stays wired", () => {
  const detail = read("../app/PackageDetail.js");
  assert.match(detail, /p\.slug === "website-premium" \? premiumLanding/);
  assert.match(detail, /landing \? landing\.h1 : title/);
  assert.match(detail, /packageWaHref\(p, L\)/);
  const tracking = read("../app/Tracking.js");
  assert.match(tracking, /a\[href\*="wa\.me"\]/);
  assert.match(tracking, /adsConversion\(call \? callLabel : label\)/);
  const defaults = read("../lib/defaults.js");
  assert.match(defaults, /googleAds: "AW-18540661285"/);
  assert.match(defaults, /googleAdsLabel: "Obe4CJr-0asdEKWU8IhF"/);
});
