import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PREMIUM_LANDING, premiumLanding } from "../lib/premium-landing.js";
import { SERVICE_PACKAGES, packageBySlug, packageWaHref } from "../lib/service-packages.js";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("premium landing copy stays on the 320 SAR launch package and names the search phrases naturally", () => {
  const launch = packageBySlug("launch");
  assert.equal(launch.price, 320);
  assert.deepEqual(SERVICE_PACKAGES.map((p) => [p.slug, p.price]), [["launch", 320]]);
  assert.equal(packageWaHref(launch, "ar"), "https://wa.me/966555916989?text=" + encodeURIComponent("السلام عليكم، أرغب في باقة الانطلاقة"));

  const ar = premiumLanding("ar");
  const en = premiumLanding("en");
  assert.equal(ar, PREMIUM_LANDING.ar);
  assert.match(ar.title, /شركة تصميم مواقع/);
  assert.match(ar.title, /تصميم موقع شركة/);
  assert.match(ar.title, /320/);
  assert.match(ar.description, /باقة الانطلاقة/);
  assert.match(ar.description, /الرياض/);
  assert.equal(ar.h1, "تصميم موقع شركة");
  assert.match(ar.blocks.map((b) => b.h2 + " " + b.text).join(" "), /شركة تصميم مواقع/);
  assert.match(ar.blocks[1].text, /الرياض/);
  assert.match(ar.blocks[1].text, /المملكة العربية السعودية/);
  assert.doesNotMatch(JSON.stringify(ar), /7,300|4,800|الباقة المميزة|نحن أفضل|أفضل شركة في/);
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
