import { SiteHeader, SiteFooter } from "../SiteChrome";
import { getContent } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { BIG_STORE_NAME, BIG_STORE_PRODUCT, STORE_PAGE_FREE } from "@/lib/big-store";
import { PackagePoints, StoreShowcase, packageShowcase } from "../PackagePoints";
import PriceAddendum from "../PriceAddendum";
import StoreCare from "../StoreCare";
import PackageTiers, { SupportTiers } from "../PackageTiers";
import { packagePath } from "@/lib/service-packages";
import AllPackagesButton from "../AllPackagesButton";
import { OfferPrice, StoreDiscountStrip } from "../OfferPrice";

const PLAN_PAGES = { purchase: "store-starter", website: "website-basic", service: "service-app-basic" };
import { STORE_CARE } from "@/lib/store-care";

export const dynamic = "force-dynamic";

const TITLE = "إنشاء متجر إلكتروني يبدأ من 8,500 ريال شراء بدون اشتراكات | المطور حسن";
const DESC = "متجر إلكتروني في ثلاث باقات تبدأ من 8,500 ريال مرة واحدة بدون اشتراكات: ربط الدفع والشحن، واستضافة ودعم فني مجاناً لسنة، ودومين مجاني. والمواقع التعريفية تبدأ من 4,900 ريال.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: "انشاء متجر الكتروني, انشاء متجر الكتروني في السعودية, متجر الكتروني مع تطبيق, تكلفة تطبيق متجر الكتروني, باقات المتجر الإلكتروني, المطور حسن",
  alternates: { canonical: "/app-store-development" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "ar_SA", url: "/app-store-development", title: TITLE, description: DESC, images: ["/images/brand-og.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/brand-og.png"] },
};

const wa = (text) => "https://wa.me/966530779934?text=" + encodeURIComponent(text);
const WA = wa("السلام عليكم، أبغى أستفسر عن باقات المتجر الإلكتروني");

// شراء لمرة واحدة بدون اشتراكات
const PLANS = [
  {
    id: "purchase",
    name: "المتجر الإلكتروني",
    price: "يبدأ من 8,500",
    unit: "ريال مرة واحدة",
    points: [
      "ثلاث باقات: 8,500 و16,500 و22,500 ريال",
      "ربط بوابات الدفع وشركات الشحن",
      "استضافة مجانية لمدة سنة",
      "دعم فني مجاني لمدة سنة",
      "دومين مجاني",
    ],
    cta: "اطلب المتجر",
    wa: WA,
  },
  {
    id: "website",
    name: "موقع تعريفي",
    price: "يبدأ من 4,900",
    unit: "ريال",
    points: [
      "ثلاث باقات: 4,900 و7,900 و10,900 ريال",
      "باقة الشركات: 32,000 ريال سنوياً، دفع سنوي فقط",
      "لوحة تحكم مع إحصائيات الزوار",
      "استضافة ودعم فني لسنة ودومين مجاني",
      "متجاوب مع الجوال والكمبيوتر",
      "سعر ثابت مرة واحدة",
    ],
    cta: "اطلب الموقع",
    wa: wa("السلام عليكم، أبغى أستفسر عن باقات الموقع التعريفي"),
  },
  {
    id: "service",
    name: "موقع خدمي + تطبيق iOS وAndroid",
    price: "يبدأ من 10,900",
    unit: "ريال مرة واحدة",
    points: ["باقتان: 10,900 و14,900 ريال، والمتكاملة تبدأ من 19,900 ريال حسب المتطلبات", "موقع لاستقبال الطلبات أو الحجوزات", "تطبيقان iOS وAndroid للعملاء", "لوحة تحكم واحدة", "سعر ثابت بدون اشتراك"],
    cta: "اطلب الموقع الخدمي",
    wa: wa("السلام عليكم، أبغى أستفسر عن باقات الموقع الخدمي مع التطبيق"),
  },
  {
    id: "property",
    name: "نظام إدارة مكتب محاماة أو أملاك",
    price: "يبدأ من 7,900",
    unit: "ريال",
    points: ["ثلاث باقات: 7,900 و12,500 و17,300 ريال", "نظام لنشاط واحد بلوحة تحكم", "استضافة لمدة سنة", "دعم فني لمدة سنة", "دومين لمدة سنة"],
    cta: "اطلب النظام",
    wa: wa("السلام عليكم، أبغى أستفسر عن باقات أنظمة إدارة الأعمال (مكتب محاماة أو أملاك)"),
  },
  {
    id: "accountant",
    name: "المحاسب المحترف",
    price: "39",
    unit: "ريال شهرياً أو 390 سنوياً",
    points: ["برنامج محاسبة سحابي على almohasebpro.com", "فواتير ضريبية برمز QR ومخازن ونقاط بيع", "تجربة مجانية 7 أيام"],
    cta: "اطلب المحاسب المحترف",
    wa: wa("السلام عليكم، أبغى برنامج المحاسب المحترف"),
  },
];

// مزايا باقات المتجر، والتطبيقات للمتجر عمل منفصل بعرض سعر
const OFFER = {
  name: BIG_STORE_NAME,
  items: BIG_STORE_PRODUCT.map((f) => (/تطبيق جوال iOS/.test(f) ? "تطبيقا iOS وAndroid للمتجر: بعرض سعر منفصل" : f)),
};

const FREE = STORE_PAGE_FREE;

const FAQ = [
  ["كم تكلفة إنشاء متجر إلكتروني؟", "ثلاث باقات تُشترى مرة واحدة بدون اشتراكات: 8,500 و16,500 و22,500 ريال، وكلها تشمل ربط الدفع والشحن، واستضافة مجانية لسنة، ودعماً فنياً مجانياً لسنة، ودوميناً مجانياً. والموقع التعريفي يبدأ من 4,900 ريال."],
  ["هل فيه اشتراك شهري؟", "لا. تدفع مرة واحدة فقط، ويصير المتجر لك."],
  ["هل بوابة الدفع والشحن داخلة في السعر؟", "نعم، وليست فاتورة بعدها: بوابة الدفع مع التقسيط عبر تابي وتمارا، وربط جميع شركات الشحن، والدومين وشهادة SSL، وزر واتساب يتواصل به عملاؤك معك، وتنبيهات الطلب داخل لوحة التحكم، وتحليلات جوجل."],
  ["كم الدعم الفني؟", "الدعم الفني مجاني لمدة سنة كاملة، ومعه استضافة مجانية لسنة. إصلاح العطل خلل في ما تم تسليمه، والميزات الجديدة تتسعّر بشكل منفصل."],
  ["هل التعامل موثق؟", "نعم، عرض سعر وعقد رسمي مرتبطان بوثيقة العمل الحر، والتحويل على آيبان باسم المطور حسن فقط."],
  [STORE_CARE.ar.faqQ, STORE_CARE.ar.faqA],
];

const LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.hassandev.sa/#person",
      name: "المطور حسن",
      alternateName: "Developer Hassan",
      jobTitle: "مطوّر مواقع وتطبيقات",
      url: "https://www.hassandev.sa/",
      telephone: "+966530779934",
      address: { "@type": "PostalAddress", addressLocality: "الرياض", addressCountry: "SA" },
    },
    {
      "@type": "Product",
      name: BIG_STORE_NAME,
      description: DESC,
      brand: { "@type": "Brand", name: "المطور حسن" },
      offers: [
        { "@type": "Offer", name: "متجر إلكتروني: الباقة الأساسية", price: "8500", priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://www.hassandev.sa/app-store-development" },
        { "@type": "Offer", name: "موقع تعريفي: الباقة الأساسية", price: "4900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://www.hassandev.sa/app-store-development" },
        { "@type": "Offer", name: "موقع خدمي مع تطبيق iOS وAndroid: الباقة الأساسية", price: "10900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://www.hassandev.sa/app-store-development" },
        { "@type": "Offer", name: "نظام إدارة أعمال (مكتب محاماة أو أملاك، شامل الاستضافة والدعم والدومين لسنة)", price: "7900", priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://www.hassandev.sa/app-store-development" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};

export default async function AppStoreDevelopment() {
  const c = localize(await getContent(), "ar");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <SiteHeader c={c} altPath="/" />
      <main id="top">
        <div className="wrap"><StoreDiscountStrip lang="ar" /></div>
        <section className="hero" style={{ padding: "56px 0 24px", textAlign: "center" }}>
          <div className="wrap">
            <p className="hero-badge">شراء بدون اشتراكات · استضافة ودعم فني سنة مجاناً</p>
            <h1 style={{ maxWidth: 900, marginInline: "auto" }}>
              إنشاء متجر إلكتروني <span className="hl">يبدأ من 8,500 ريال</span> مع المطور حسن
            </h1>
            <p className="lead" style={{ maxWidth: 780, marginInline: "auto" }}>
              أنا <strong>المطور حسن</strong>. أبني لك المتجر ولوحة التحكم مع ربط الدفع والشحن، في ثلاث باقات تختار منها ما يناسبك. تدفع مرة واحدة بدون اشتراكات، والاستضافة والدعم الفني مجاناً لسنة، والدومين مجاني.
            </p>
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <a className="btn" href={WA} target="_blank" rel="noopener">اطلب متجرك على واتساب</a>
              <a className="btn btn-ghost" href="#packages">الأسعار</a>
            </div>
          </div>
        </section>

        <section id="packages" className="sec">
          <div className="wrap">
            <h2>الأسعار</h2>
            <p className="sub">شراء لمرة واحدة بدون اشتراكات.</p>
            <div className="pk-grid">
              {PLANS.map((p, i) => (
                <article key={p.id} id={p.id} className={(i === 0 ? "pk pk-featured" : "pk") + (PLAN_PAGES[p.id] ? " pk-linked" : "")}>
                  <div className="pk-head"><div><h3>{PLAN_PAGES[p.id] ? <a className="pk-card-link" href={packagePath(PLAN_PAGES[p.id], "ar")}>{p.name}</a> : p.name}</h3></div></div>
                  <p className="pk-price">
                    <OfferPrice slug={PLAN_PAGES[p.id]} regular={p.price} unit={p.unit} lang="ar" />
                  </p>
                  <PackagePoints features={p.points} lang="ar" />
                  <a className="btn" href={p.wa} target="_blank" rel="noopener">{p.cta}</a>
                </article>
              ))}
            </div>
            <AllPackagesButton lang="ar" />
          </div>
        </section>

        <section id="big-store" className="sec sec-alt">
          <div className="wrap narrow">
            <h2>ماذا يشمل المتجر</h2>
            <p className="sub">مزايا المتجر حسب الباقة، والفرق بين الباقات في جدول المقارنة بصفحة الباقات.</p>
            <PackagePoints features={OFFER.items} lang="ar" />
            <StoreShowcase data={packageShowcase(OFFER)} lang="ar" />
          </div>
        </section>

        <section id="addons" className="sec">
          <div className="wrap narrow">
            <h2>داخلة في السعر مجاناً</h2>
            <p className="sub">مع المتجر، بدون فاتورة إضافية.</p>
            <div className="addons">
              {FREE.map((item) => (
                <div key={item} className="addon">
                  <div className="addon-txt"><h3>{item}</h3></div>
                  <span className="addon-price">مجاناً</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PriceAddendum lang="ar" />

        <section id="tiers-section" className="sec">
          <div className="wrap">
            <PackageTiers lang="ar" strip={false} allLink />
            <SupportTiers lang="ar" allLink />
          </div>
        </section>

        <section id="faq" className="sec">
          <div className="wrap narrow">
            <h2>أسئلة عن السعر والدعم</h2>
            <div className="faq">
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
            <div className="cta-row" style={{ justifyContent: "center", marginTop: 24 }}>
              <a className="btn" href={WA} target="_blank" rel="noopener">تواصل مع المطور حسن على واتساب</a>
            </div>
          </div>
        </section>
        <StoreCare lang="ar" />
      </main>
      <SiteFooter c={c} />
    </>
  );
}
