import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  OFFER_DESCRIPTION,
  OFFER_FAQ,
  OFFER_FEATURES,
  OFFER_FEATURE_TITLES,
  OFFER_NAME,
  OFFER_PATH,
  OFFER_PHONE,
  OFFER_PRICE,
  OFFER_TITLE,
  OFFER_TRUST,
  OFFER_WA_TEXT,
  OFFER_WHATSAPP,
  OFFER_WORK,
  offerTelHref,
  offerWaHref,
} from "../lib/offer-landing.js";
import { MENU_NAV, RESERVED_SLUGS } from "../lib/sitelinks.js";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const pageSrc = () =>
  [read("../app/offer/page.js"), read("../app/offer/OfferLanding.js"), read("../lib/offer-landing.js")].join("\n");

test("the 320 SAR offer page stays off the main nav and main pricing", () => {
  assert.equal(OFFER_PATH, "/offer");
  assert.equal(OFFER_PRICE, 320);
  assert.equal(OFFER_NAME, "باقة الانطلاقة");
  assert.equal(MENU_NAV.some((item) => item.path === "/offer" || item.id === "offer"), false);
  assert.equal(RESERVED_SLUGS.has("offer"), true);
  const home = read("../app/lumen/LumenHome.js") + read("../app/page.js") + read("../lib/lumen-copy.js");
  const packages = read("../app/lumen/LumenPackages.js") + read("../app/packages/page.js");
  const chrome = read("../app/SiteChrome.js") + read("../lib/sitelinks.js");
  assert.doesNotMatch(home, /href=["']\/offer|550|780|4,800|7,300/);
  assert.doesNotMatch(packages, /href=["']\/offer|4,800|7,300/);
  assert.doesNotMatch(chrome, /path: "\/offer"/);
  assert.match(read("../app/sitemap.js"), /\/offer/);
});

test("offer copy stays within the package facts and required contact rules", () => {
  const src = pageSrc();
  assert.equal(OFFER_TITLE, "موقع لنشاطك بـ 320 ريال | المطور حسن");
  assert.equal(OFFER_PHONE, "0555916989");
  assert.equal(OFFER_WHATSAPP, "966555916989");
  assert.match(offerWaHref(), /^https:\/\/wa\.me\/966555916989\?text=/);
  assert.match(offerWaHref(), new RegExp(encodeURIComponent(OFFER_WA_TEXT)));
  assert.equal(offerTelHref(), "tel:+966555916989");
  assert.equal(OFFER_FEATURES.length, 8);
  assert.equal(OFFER_FEATURE_TITLES.length, 8);
  assert.deepEqual(OFFER_FEATURES, [
    "موقع بتصميم جذاب بالعربي والإنجليزي (حتى 3 صفحات)",
    "لوحة تحكم تعدّل منها محتواك",
    "تهيئة لمحركات البحث (SEO)",
    "ربط إيميل رسمي باسم نشاطك",
    "زر واتساب ونموذج تواصل وخرائط قوقل",
    "الاستضافة والدومين لأول سنة",
    "جولة تعديل واحدة",
    "تسليم خلال 5 أيام",
  ]);
  assert.equal(OFFER_FAQ.length, 4);
  assert.match(OFFER_DESCRIPTION, /بالعربي والإنجليزي/);
  assert.match(OFFER_DESCRIPTION, /لوحة تحكم/);
  assert.doesNotMatch(src, /موقع عربي من|موقع عربي فقط|الباقات الأعلى|النسخة الإنجليزية ضمن/);
  assert.match(OFFER_TRUST, /FL-273857775/);
  assert.match(OFFER_TRUST, /0000341941/);
  assert.match(src, /dir="ltr"/);
  assert.match(read("../app/offer/OfferLanding.js"), /SBC_FREELANCE_DOC/);
  assert.match(read("../app/offer/OfferSticky.js"), /wa.me|href/);
  assert.match(src, /offerWaHref/);
  assert.doesNotMatch(src, /موقع تعريفي|مواقع تعريفية|مجاناً|مجانا|0530779934|966530779934/);
  assert.doesNotMatch(src, /تقييم|نجوم|عميل سعيد|testimonial|آلاف العملاء/i);
  assert.match(read("../app/offer/page.js"), /index: true/);
  assert.match(read("../app/offer/page.js"), /keywords:/);
  assert.doesNotMatch(read("../app/offer/page.js"), /موقع تعريفي|مواقع تعريفية/);
  assert.match(read("../app/layout.js"), /x-offer-page/);
  assert.match(read("../app/offer/OfferLanding.js"), /href="\/packages"/);
  const visiblePrice = read("../app/offer/OfferLanding.js").match(/780|550|320/g) || [];
  assert.equal(visiblePrice.length, 0);
  assert.match(read("../app/offer/OfferLanding.js"), /\{OFFER_PRICE\}/);
  assert.doesNotMatch(pageSrc(), /780|550/);
});

test("offer portfolio reuses existing work and skips excluded sites", () => {
  assert.ok(OFFER_WORK.length >= 6);
  assert.equal(OFFER_WORK.some((item) => ["breykoud", "hassantask", "transportrose"].includes(item.id)), false);
  assert.doesNotMatch(JSON.stringify(OFFER_WORK), /بريك عود|حراجنا|علوم حسن|breykoud|hassantask/);
  for (const item of OFFER_WORK) {
    assert.match(item.image, /^\/images\/work\/.+\.webp$/);
    assert.ok(existsSync(new URL("../public" + item.image, import.meta.url)));
  }
  assert.match(OFFER_DESCRIPTION, /باقة الانطلاقة/);
});
