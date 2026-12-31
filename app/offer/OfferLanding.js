import { getContent } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { BrandLogo } from "../SiteChrome";
import {
  OFFER_DESCRIPTION,
  OFFER_FAQ,
  OFFER_FEATURES,
  OFFER_NAME,
  OFFER_PHONE,
  OFFER_PRICE,
  OFFER_STEPS,
  OFFER_UPGRADE_NOTE,
  OFFER_WORK,
  offerTelHref,
  offerWaHref,
} from "@/lib/offer-landing";
import { SBC_AUTH_NUMBER, SBC_FREELANCE_DOC } from "@/lib/sbc-certificate";
import OfferSticky from "./OfferSticky";
import "./offer.css";

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function hostOf(url) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function WaBtn({ className, children, label }) {
  return (
    <a className={className} href={offerWaHref()} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <WaIcon />
      {children}
    </a>
  );
}

export default async function OfferLanding() {
  const c = localize(await getContent(), "ar");
  const heroShot = OFFER_WORK[0];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: OFFER_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const offerLd = {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: OFFER_NAME,
    description: OFFER_DESCRIPTION,
    price: String(OFFER_PRICE),
    priceCurrency: "SAR",
    availability: "https://schema.org/InStock",
    url: "https://www.hassandev.sa/offer",
    seller: { "@type": "Organization", name: c.brand?.name || "المطور حسن" },
  };

  return (
    <div className="of">
      <header className="of-nav">
        <div className="of-wrap of-nav-in">
          <a className="of-brand" href="/" aria-label={c.brand?.name || "المطور حسن"}>
            <BrandLogo b={c.brand || {}} alt="" />
            <span>{c.brand?.name || "المطور حسن"}</span>
          </a>
          <WaBtn className="of-btn of-btn-gold of-btn-sm" label="تواصل عبر واتساب">
            <span>واتساب</span>
          </WaBtn>
        </div>
      </header>

      <main>
        <section className="of-hero">
          <div className="of-wrap of-hero-grid">
            <div>
              <p className="of-kicker"><i aria-hidden="true" />عرض خاص للأنشطة في السعودية</p>
              <h1>موقع لنشاطك <em>يليق بهويتك</em> ويوصلك بعميلك</h1>
              <p className="of-lead">
                {OFFER_NAME}: موقع عربي من صفحة إلى 3 صفحات، بتصميم مخصص على هوية نشاطك، مع واتساب ونموذج تواصل وخرائط قوقل. تسليم خلال 5 أيام.
              </p>
              <div className="of-hero-ctas">
                <WaBtn className="of-btn of-btn-gold of-btn-lg">اطلب الباقة عبر واتساب</WaBtn>
                <a className="of-btn of-btn-ghost of-btn-lg" href="#package">تفاصيل الباقة</a>
              </div>
              <ul className="of-hero-points">
                <li>تصميم على هوية نشاطك</li>
                <li>دومين واستضافة للسنة الأولى</li>
                <li>تسليم خلال 5 أيام</li>
              </ul>
            </div>
            {heroShot && (
              <aside className="of-hero-card">
                <div className="of-phone">
                  <img src={heroShot.image} alt={heroShot.nameAr} width={390} height={844} />
                </div>
                <p>نموذج من أعمال سابقة: {heroShot.nameAr}</p>
              </aside>
            )}
          </div>
        </section>

        <section className="of-sec of-sec-alt" id="package">
          <div className="of-wrap of-price">
            <article className="of-plan">
              <div className="of-plan-top">
                <h2>{OFFER_NAME}</h2>
                <span className="of-badge">عرض الإطلاق</span>
              </div>
              <div className="of-amount">
                <b>{OFFER_PRICE}</b>
                <span>ريال فقط</span>
              </div>
              <p className="of-once">سعر ثابت يُدفع مرة واحدة</p>
              <ul>
                {OFFER_FEATURES.map((item) => (
                  <li key={item}><Check />{item}</li>
                ))}
              </ul>
              <WaBtn className="of-btn of-btn-gold">اطلب الباقة عبر واتساب</WaBtn>
              <p className="of-note">
                {OFFER_UPGRADE_NOTE}{" "}
                <a href="/packages">شاهد باقات الموقع الرئيسي</a>
              </p>
            </article>
            <aside className="of-side">
              <h3>مناسبة لمن يبدأ حضوره على الإنترنت</h3>
              <p>إن كان نشاطك يحتاج موقعاً واضحاً يعرّف بك ويسهّل التواصل، فهذه الباقة تغطي الأساس بدون تعقيد.</p>
              <ul className="of-side-list">
                <li>صفحات مرتبة على الجوال والكمبيوتر</li>
                <li>تواصل مباشر عبر واتساب ونموذج</li>
                <li>ظهور النشاط على خرائط قوقل</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="of-sec">
          <div className="of-wrap">
            <h2>ماذا تحصل عليه</h2>
            <p className="of-sub">بنود الباقة كما هي، بدون إضافات غير مذكورة.</p>
            <div className="of-feats">
              {OFFER_FEATURES.map((item, i) => (
                <article className="of-feat" key={item}>
                  <b>{["الموقع والتصميم", "التواصل والخرائط", "الدومين والاستضافة", "التعديل", "التسليم"][i]}</b>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="of-sec of-sec-alt">
          <div className="of-wrap">
            <h2>نماذج من الأعمال</h2>
            <p className="of-sub">مواقع منشورة من تنفيذ المطور حسن، لتطّلع على الشكل قبل الطلب.</p>
            <div className="of-strip">
              {OFFER_WORK.map((item) => (
                <article className="of-work" key={item.id}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <span className="of-phone">
                      <img src={item.image} alt={item.nameAr} width={390} height={844} loading="lazy" decoding="async" />
                    </span>
                    <b>{item.nameAr}</b>
                    <small dir="ltr">{hostOf(item.url)}</small>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="of-sec">
          <div className="of-wrap">
            <h2>ثلاث خطوات حتى التسليم</h2>
            <p className="of-sub">تواصل، ثم تصميم، ثم تسليم.</p>
            <div className="of-steps">
              {OFFER_STEPS.map((step) => (
                <article className="of-step" key={step.n}>
                  <span>{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="of-sec of-sec-alt">
          <div className="of-wrap">
            <p className="of-trust">
              مرخّص من وزارة الموارد البشرية (<b dir="ltr">{SBC_FREELANCE_DOC}</b>)
              {" • "}
              موثّق في المركز السعودي للأعمال (<b dir="ltr">{SBC_AUTH_NUMBER}</b>)
            </p>
          </div>
        </section>

        <section className="of-sec">
          <div className="of-wrap">
            <h2>أسئلة قبل الطلب</h2>
            <p className="of-sub">إجابات مختصرة من بنود الباقة.</p>
            <div className="of-faq">
              {OFFER_FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="of-sec">
          <div className="of-wrap">
            <div className="of-final">
              <h2>جاهز تبدأ موقع نشاطك؟</h2>
              <p>راسلنا على واتساب ونبدأ معك من تفاصيل الباقة.</p>
              <WaBtn className="of-btn of-btn-gold of-btn-lg">تواصل عبر واتساب</WaBtn>
              <p className="of-phone-line">
                أو اتصل على <a href={offerTelHref()} dir="ltr">{OFFER_PHONE}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="of-foot">
        <div className="of-wrap">
          © {new Date().getFullYear()} {c.brand?.name || "المطور حسن"} · الرياض
        </div>
      </footer>

      <OfferSticky href={offerWaHref()}>
        <WaIcon /> اطلب الباقة عبر واتساب
      </OfferSticky>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([offerLd, faqLd]).replace(/</g, "\\u003c") }} />
    </div>
  );
}
