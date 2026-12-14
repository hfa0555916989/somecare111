import { getContent } from "./content";
import { listDocs, totals, createDoc, cleanDoc } from "./docs";
import { obj, arr, S, N, oneOf } from "./ai";
import { paymentPlan, withPaymentTerm } from "./quote-defaults";
import { SERVICE_PACKAGES, isYearly, packageFeatures, packageTitle, packageSpecs, cardPackageSlug } from "./service-packages";
import { packageSellPrice } from "./package-offers";
import { getDiscounts } from "./discounts-store";
import { activeDiscount } from "./discounts.js";

function tiersText(now = Date.now(), discounts = null) {
  return SERVICE_PACKAGES.map(
    (p) => `- ${packageTitle(p, "en")} [${p.slug}]: ${packageSellPrice(p, now, discounts)} SAR${activeDiscount(p.slug, p.price, discounts, now) ? ` (list price ${p.price}, admin discount active)` : ""} ${p.plan === "annual" ? "a year, paid upfront, no monthly option and no discount" : isYearly(p) ? "a year (store support renewal from year two, paid upfront; support stops after 7 days late, the store after 15 days)" : "one-time"}. ${packageSpecs(p, "en").map(([k, v]) => `${k}: ${v}`).join("; ")}. Features: ${packageFeatures(p, "en").join("; ")}.`
  ).join("\n");
}

// مرجع الأسعار: الباقات والإضافات في الموقع + العروض والعقود السابقة (لاقتراح سعر لا يبتعد عنها كثيراً)
export async function pricingReference(c) {
  const content = c || (await getContent());
  const docs = await listDocs().catch(() => []);
  const discounts = await getDiscounts().catch(() => null);
  return {
    packages: (content.packages || []).map((p) => {
      const slug = cardPackageSlug(p);
      const amount = slug ? packageSellPrice(slug, Date.now(), discounts) : p.price;
      const shown = typeof amount === "number" && Number.isFinite(amount) ? amount.toLocaleString("en-US") : amount;
      return { name: p.name, price: `${p.pricePrefix || ""} ${shown} ${p.unit || ""}`.trim(), desc: p.desc, features: p.features };
    }),
    addons: (content.addons || []).map((a) => ({ title: a.title, price: a.price, desc: a.desc })),
    pastDocs: docs
      .filter((d) => ["accepted", "sent"].includes(d.status) && d.sections?.length)
      .slice(0, 25)
      .map((d) => ({
        number: d.number, status: d.status, type: d.type, title: d.title, date: d.date, total: totals(d).total,
        sections: d.sections.map((s) => ({ title: s.title, qty: s.qty, price: s.price })),
      })),
    vatRate: Number(content.contracts?.vatRate) || 0,
  };
}

export function pricingRules(now = Date.now(), discounts = null) {
  return `Pricing rules for this developer:
- The published offer is in SAR and there are NO subscriptions or monthly plans. Websites, the online store, apps and the law office and property management systems are sold as fixed one-time packages. There are three services (business website in three packages 4,900 / 7,900 / 10,900; online store 8,500 / 16,500 / 22,500, where the 16,500 and 22,500 packages include iOS and Android apps; service website with iOS and Android apps 10,900 / 14,900, and a complete level from 19,900 priced on requirements) plus the law office and property management systems 7,900 / 12,500 / 17,300. Use the package prices exactly; never raise or lower them. A discount is only added when the owner asks for one.
${tiersText(now, discounts)}
- Every package includes a domain, hosting and one year of technical support, SEO setup and continuous security updates. Not included: content writing and product photography, payment-gateway and shipping-company fees, Apple/Google developer account fees.
- Each higher package includes everything in the lower one of the same service. Recommend the cheapest package that covers what the client asked for, and name what the next package adds. A store that needs its own iOS and Android apps takes the 16,500 or 22,500 package, which include them. The complete service-website level starts from 19,900: price it from the requirements and say so. Law office and property management systems: 7,900 / 12,500 / 17,300 SAR. Retired prices (150, 850, 1,500, 2,300, 4,800, 4,900, 11,300 and 1,700) must never be quoted.
- The Advanced business website (10,900 SAR) adds company-domain email inside the dashboard (up to 3,000 messages a month, incoming and outgoing, in the first year; a larger volume is an upgrade the client pays for, and only with their approval), staff accounts (up to 10), ad pixels (Meta, Snapchat, TikTok and X), unlimited email addresses with notification routing, and an auto-reply with the company logo. A client's existing mailbox on the domain is only moved with their approval, and old messages are not migrated.
- The Company package (باقة الشركات, website-companies) is 32,000 SAR a year, annual payment only, with no monthly option and no discount. It includes designing and building the website with every Advanced-package feature, priority support with a fast reply, 3 revisions a month, advanced statistics and a monthly report with recommendations, and protection, backups and ongoing follow-up. The website is delivered in 14 days; the contract term is one year, and delivery time does not replace that term. The domain, local hosting inside Saudi Arabia and official email (Google Workspace) are not included. They are one optional add-on at 4,500 SAR a year. Never list a domain or hosting as included in this package.
- Annual technical support from year two is a single plan at 300 SAR a year, with every feature of the former complete support plan (hosting, daily backups, security updates, bug fixes, WhatsApp support, app-store update follow-up, quarterly review, priority same-day response and 5 small edits a month). The first year of support is free with every store. Do not quote the retired 1,800 / 3,500 / 6,000 support prices.
- The developer's own accounting software "المحاسب المحترف" (Professional Accountant, https://almohasebpro.com) is a separate SaaS product: 39 SAR per month or 390 SAR per year, with a 7-day free trial. It is the only monthly software price; mention it only when the client asks about accounting software, and never turn the one-time website, store or app packages into monthly plans. The Company package is a separate annual contract at 32,000 SAR a year and must not be offered monthly.
- A line price is the start of a published range, and the note must keep the full range. Do not collapse a range into a single undocumented number.
- Only work that no package covers may be priced from past quotes and contracts, and say what the price is based on.
- Bug fixes mean defects in what was delivered. New feature requests are quoted and paid separately.
- Use the delivery time of the chosen package. Delivery depends on the client providing content on time.
- Payment gateways (Moyasar, Tabby, Tamara, Al Rajhi, cash on delivery), shipping carriers (Aramex, SMSA, OTO, Torod, Saudi Post), are in every store package, and the ZATCA e-invoice from the Standard store package up; the iOS and Android apps come with the service website packages, and apps for a store are quoted separately. Push notifications are included with the apps. The customer can track where an order is and who has it. The merchant dashboard includes live order status and location tracking.
- Do not claim an accounting system inside the store platform, AI banner generation, or AI import (the accounting software is the separate Professional Accountant product above).
- App Store and Google Play publishing depends on store review, usually about one to two weeks, and needs the client's developer accounts (Apple annual fee, Google one-time fee).
- A package with "admin discount active" is currently sold at the discounted price shown (quotes built from the package show the list price, the discount line and the total). Use the discounted price, not the list price.
- Prices are plain numbers in SAR.`;
}

// مخطط وثيقة يبنيها الذكاء الاصطناعي (عرض سعر، عقد، أو مقترح مشروع)
export const DOC_SCHEMA = obj({
  type: oneOf(["quote", "contract", "proposal", "invoice"]),
  title: S,
  subtitle: S,
  intro: S,
  client: obj({ name: S, company: S, phone: S, email: S, city: S }),
  sections: arr(obj({ title: S, desc: S, qty: N, price: N, note: S, features: arr(S), tags: arr(S) })),
  duration: S,
  recurring: arr(S),
  support: arr(S),
  annex: arr(obj({ title: S, intro: S, points: arr(S) })),
  // مدة العقد وتاريخ استحقاق الفاتورة (YYYY-MM-DD أو "")
  period: obj({ start: S, end: S }),
  dueDate: S,
  ref: S,
});

// ينشئ مسودة وثيقة (لا تُرسل للعميل حتى تراجعها وتغيّر حالتها)
export async function createDraftDoc(data, c) {
  const content = c || (await getContent());
  const k = content.contracts || {};
  const type = ["quote", "contract", "proposal", "invoice"].includes(data.type) ? data.type : "quote";
  const terms = type === "contract" ? k.contractTerms : type === "quote" ? k.quoteTerms : type === "invoice" ? ["يُرجى سداد المبلغ بالتحويل البنكي قبل تاريخ الاستحقاق."] : [];
  const due = new Date(Date.now() + (3 * 3600 + 7 * 86400) * 1000).toISOString().slice(0, 10);
  const doc = cleanDoc({
    ...data,
    type,
    number: "",
    validDays: type === "quote" ? Number(k.validDays) || 15 : 0,
    vatRate: type === "invoice" ? 0 : Number(k.vatRate) || 0,
    dueDate: type === "invoice" ? data.dueDate || due : "",
    terms: data.terms?.length ? data.terms : terms || [],
    status: "draft",
  });
  // عروض الأسعار والعقود من الذكاء الاصطناعي تأخذ جدول الدفعات المقترح
  if ((type === "quote" || type === "contract") && !doc.payments.length) {
    doc.payments = paymentPlan(doc);
    if (doc.payments.length) doc.terms = withPaymentTerm(doc.terms);
  }
  return createDoc(doc);
}
