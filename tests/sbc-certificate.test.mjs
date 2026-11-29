import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { SBC_AUTH_NUMBER, SBC_SEAL_SCRIPT, SBC_SEAL_TOKEN, SBC_VERIFY_URL } from "../lib/sbc-certificate.js";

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
  assert.equal(SBC_VERIFY_URL, "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341941");
  assert.equal(SBC_AUTH_NUMBER, "0000341941");
  assert.match(badge, /SBC_VERIFY_URL/);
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
