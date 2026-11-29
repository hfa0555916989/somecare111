import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { SBC_AUTH_NUMBER, SBC_INQUIRY_URL, SBC_SEAL_SCRIPT, SBC_SEAL_TOKEN, SBC_VERIFY_URL, extractSbcCertificateDetailsUrl, resolveOfficialSbcVerifyUrl, sbcVerifyHref } from "../lib/sbc-certificate.js";

test("the SBC seal is in the root layout with the official token and script", () => {
  const layout = readFileSync(new URL("../app/layout.js", import.meta.url), "utf8");
  const seal = readFileSync(new URL("../app/SbcSeal.js", import.meta.url), "utf8");
  assert.match(layout, /<SbcSeal \/>/);
  assert.match(seal, /className="sbc-verify-seal"/);
  assert.match(seal, /data-position="bottom-left"/);
  assert.equal(SBC_SEAL_TOKEN, "amJiNWxSREdOZEx2Rm9UU3poNFV4UT09");
  assert.match(seal, /data-token=\{SBC_SEAL_TOKEN\}/);
  assert.equal(SBC_SEAL_SCRIPT, "https://eauthenticate.saudibusiness.gov.sa/EAuthSealApi/seal.js");
  assert.match(seal, /<script src=\{SBC_SEAL_SCRIPT\} async \/>/);
});

test("the homepage hero shows the certificate badge with official verify and view links", () => {
  const page = readFileSync(new URL("../app/HomePage.js", import.meta.url), "utf8");
  const badge = readFileSync(new URL("../app/SbcCertificateBadge.js", import.meta.url), "utf8");
  const copy = readFileSync(new URL("../lib/sbc-certificate.js", import.meta.url), "utf8");
  assert.match(page, /<h1><Hl text=\{c\.hero\.title\} \/><\/h1>/);
  assert.match(page, /<SbcCertificateBadge lang=\{c\.lang\} \/>/);
  assert.equal(SBC_VERIFY_URL, "/verify-certificate");
  assert.equal(sbcVerifyHref("ar"), "/verify-certificate");
  assert.equal(sbcVerifyHref("en"), "/verify-certificate?lang=en");
  assert.equal(SBC_AUTH_NUMBER, "0000341941");
  assert.match(badge, /sbcVerifyHref/);
  assert.match(badge, /SBC_CERT_PDF/);
  assert.match(copy, /تحقق من الشهادة/);
  assert.match(copy, /عرض الشهادة/);
  assert.match(copy, /Verify certificate/);
  assert.match(copy, /View certificate/);
});

test("the published certificate files are the full uncropped page and the complete PDF", () => {
  const png = new URL("../public/certificates/sbc-ecommerce-certificate.png", import.meta.url);
  const pdf = new URL("../public/certificates/sbc-ecommerce-certificate.pdf", import.meta.url);
  assert.equal(existsSync(png), true);
  assert.equal(existsSync(pdf), true);
  assert.ok(statSync(png).size > 200000, "certificate PNG should be a full-page render");
  assert.ok(statSync(pdf).size > 200000, "certificate PDF should be the original file");
  const pngBuf = readFileSync(png);
  assert.equal(pngBuf[0], 0x89);
  const pdfBuf = readFileSync(pdf);
  assert.equal(pdfBuf.subarray(0, 5).toString(), "%PDF-");
});

test("floating buttons sit on the right and the package bar leaves room for the seal", () => {
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.float-btns\{[^}]*right:20px;left:auto/);
  assert.doesNotMatch(css, /\.float-btns\{[^}]*inset-inline-start:20px/);
  assert.match(css, /\.pkd-sticky\{[^}]*padding-left:calc\(18px \+ 120px \+ 16px\)/);
});

test("a compact certificate badge sits at the packages, package-detail and contact decision moments", () => {
  const packages = readFileSync(new URL("../app/SitelinkPage.js", import.meta.url), "utf8");
  const detail = readFileSync(new URL("../app/PackageDetail.js", import.meta.url), "utf8");
  const home = readFileSync(new URL("../app/HomePage.js", import.meta.url), "utf8");
  const badge = readFileSync(new URL("../app/SbcCertificateBadge.js", import.meta.url), "utf8");
  assert.match(packages, /<h1>\{id === "packages" && c\.lang !== "en" \? "الباقات والأسعار" : h1\}<\/h1>/);
  assert.match(packages, /<SbcCertificateBadge lang=\{c\.lang\} compact variant="page" \/>/);
  assert.match(detail, /اطلب هذه الباقة عبر واتساب/);
  assert.match(detail, /<SbcCertificateBadge lang=\{c\.lang\} compact variant="page" \/>/);
  assert.match(home, /<SbcCertificateBadge lang=\{c\.lang\} compact \/>/);
  assert.match(badge, /compact = false/);
  assert.match(badge, /variant = "hero"/);
});

test("extracts the official details URL with vt and rejects unsafe hosts", () => {
  const official = extractSbcCertificateDetailsUrl(
    '<a class="sbc-link" href="https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941?vt=1.WGT.TESTTOKEN">عرض التحقق</a>',
  );
  assert.equal(official, "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941?vt=1.WGT.TESTTOKEN");
  const encoded = extractSbcCertificateDetailsUrl(
    '<a href="https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941?vt=1.WGT.TEST&amp;lang=ar">x</a>',
  );
  assert.equal(encoded, "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941?vt=1.WGT.TEST&lang=ar");
  const relative = extractSbcCertificateDetailsUrl('<a href="/certificate-details/0000341941/1.WGT.PATH">x</a>');
  assert.equal(relative, "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941/1.WGT.PATH");
  assert.equal(extractSbcCertificateDetailsUrl('<a href="https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941">no vt</a>'), null);
  assert.equal(extractSbcCertificateDetailsUrl('<a href="https://evil.example/certificate-details/0000341941?vt=1">x</a>'), null);
});

test("resolveOfficialSbcVerifyUrl returns the official details URL with a fresh vt", async () => {
  const html = '<a class="sbc-link" href="https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941?vt=1.WGT.TESTTOKEN">عرض التحقق</a>';
  const dest = await resolveOfficialSbcVerifyUrl({ fetchImpl: async () => new Response(html, { status: 200 }) });
  assert.equal(dest, "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941?vt=1.WGT.TESTTOKEN");
});

test("resolveOfficialSbcVerifyUrl falls back to the official inquiry page if the seal cannot be read", async () => {
  const dest = await resolveOfficialSbcVerifyUrl({ fetchImpl: async () => new Response("no link", { status: 200 }) });
  assert.equal(dest, SBC_INQUIRY_URL);
});

test("the site verify path is a 302 route to the official SBC domain", () => {
  const route = readFileSync(new URL("../app/verify-certificate/route.js", import.meta.url), "utf8");
  const badge = readFileSync(new URL("../app/SbcCertificateBadge.js", import.meta.url), "utf8");
  assert.match(route, /NextResponse\.redirect\(dest, 302\)/);
  assert.match(route, /resolveOfficialSbcVerifyUrl/);
  assert.match(badge, /sbcVerifyHref/);
});
