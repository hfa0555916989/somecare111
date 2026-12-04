import { formatPrice, packageBySlug, packagePath, packagesIn } from "@/lib/service-packages";
import {
  DEC_OFFER_ORIGINAL,
  DEC_OFFER_SLUG,
  decemberOfferCopy,
  priceStates,
} from "@/lib/december-offer";
import { getDiscounts } from "@/lib/discounts-store";
import { anyActiveDiscount } from "@/lib/discounts";
import { listPriceOf } from "@/lib/discounts-store";

// الشريط وأسعار العرض موجودة في HTML دائماً، وتظهر فقط عندما تكون الفئة dec-offer
// على الصفحة (يضبطها سكربت في الرأس حسب الساعة في الرياض، وأيضاً الخادم وقت الطلب).

export function DecemberOfferBanner({ lang = "ar", orderHref, className = "" }) {
  const t = decemberOfferCopy(lang);
  const detailsHref = packagePath(DEC_OFFER_SLUG, lang);
  return (
    <aside className={"dec-banner" + (className ? ` ${className}` : "")} aria-label={t.badge}>
      <div className="wrap dec-banner-in">
        <div className="dec-banner-text">
          <p className="dec-banner-badge">{t.badge}</p>
          <p className="dec-banner-title">{t.title}</p>
          <p className="dec-banner-note">{t.note}</p>
        </div>
        <div className="dec-banner-cta">
          <a className="btn btn-sm" href={detailsHref}>
            {t.details}
          </a>
          <a className="btn btn-sm btn-ghost" href={orderHref} target="_blank" rel="noopener">
            {t.order}
          </a>
        </div>
      </div>
    </aside>
  );
}

// عرض سعر مخفَّض بتخطيط موحّد في كل الصفحات: السعر القديم مشطوب في الأعلى، والسعر الحالي تحته بالخط العريض وبلون التمييز، ثم الشارة.
function PriceStack({ st, unit, lang, note, text, cls = "" }) {
  const en = lang === "en";
  const tag = st.kind === "december" ? text.badge : en ? `${st.percent}% off` : st.label;
  return (
    <span className={"price-stack" + (cls ? ` ${cls}` : "")}>
      <del className="price-old">{formatPrice(st.list)}</del>
      <span className="price-now">
        <strong>{formatPrice(st.price)}</strong>
        {unit ? <span>{unit}</span> : null}
      </span>
      <span className="price-tag">{tag}</span>
      {note && st.kind === "december" ? <small className="price-sale-note">{text.includeNote}</small> : null}
    </span>
  );
}

// السعر في البطاقات والصفحات. الأسعار المخفّضة تُقرأ من إعدادات «الخصومات» وقت الطلب.
export async function OfferPrice({ slug, regular, unit = "", lang = "ar", note = true }) {
  const text = decemberOfferCopy(lang);
  const known = slug && packageBySlug(slug);
  const regularLabel = typeof regular === "number" ? formatPrice(regular) : String(regular ?? formatPrice(DEC_OFFER_ORIGINAL));
  if (!known) {
    return (
      <>
        <strong>{regularLabel}</strong>
        {unit ? <span>{unit}</span> : null}
      </>
    );
  }
  const { regular: reg, sale } = priceStates(slug, await getDiscounts());
  const regNode =
    reg.kind === "plain" ? (
      <>
        <strong>{regularLabel}</strong>
        {unit ? <span>{unit}</span> : null}
      </>
    ) : (
      <PriceStack st={reg} unit={unit} lang={lang} note={note} text={text} />
    );
  if (!sale) return regNode;
  return (
    <>
      <span className="price-regular">{regNode}</span>
      <span className="price-sale">
        <PriceStack st={sale} unit={unit} lang={lang} note={note} text={text} />
      </span>
    </>
  );
}

// «تبدأ من» لفئة: أقل سعر فعّال في الفئة (والسعر القديم مشطوب فوقه إن كان مخفّضاً)
export async function StartsFromOffer({ lang, cat, yearly }) {
  const en = lang === "en";
  const discounts = await getDiscounts();
  const suffix = yearly ? (en ? " a year" : " سنوياً") : "";
  const phrase = (n) => (en ? `starts from ${formatPrice(n)} SAR${suffix}` : `تبدأ من ${formatPrice(n)} ريال${suffix}`);
  const text = decemberOfferCopy(lang);
  const states = packagesIn(cat).map((p) => priceStates(p.slug, discounts));
  const lowest = (pick) => states.map(pick).filter(Boolean).sort((a, b) => a.price - b.price)[0];
  const reg = lowest((s) => s.regular);
  const sale = lowest((s) => s.sale);
  const node = (st) =>
    st.kind === "plain" ? (
      phrase(st.price)
    ) : (
      <span className="price-stack price-stack-sm">
        <del className="price-old">{formatPrice(st.list)}</del>
        <span className="price-now">
          <strong>{phrase(st.price)}</strong>
        </span>
        <span className="price-tag">{st.kind === "december" ? text.badge : en ? `${st.percent}% off` : st.label}</span>
      </span>
    );
  if (!sale || sale.price >= reg.price) return node(reg);
  return (
    <>
      <span className="price-regular">{node(reg)}</span>
      <span className="price-sale">{node(sale)}</span>
    </>
  );
}

// شريط الرئيسية: يظهر فقط والمفتاح العام للخصومات مفعّل وفيه خصم فعّال. النص قابل للتعديل من لوحة التحكم.
export async function DiscountBanner({ lang = "ar", orderHref }) {
  const d = await getDiscounts();
  if (!anyActiveDiscount(d, listPriceOf)) return null;
  const en = lang === "en";
  const text = en ? "Our December discounts: 80% off, contact us now" : d.bannerText;
  const cta = en ? "contact us now" : d.bannerCta;
  const at = text.lastIndexOf(cta);
  const before = at >= 0 ? text.slice(0, at) : `${text} `;
  const after = at >= 0 ? text.slice(at + cta.length) : "";
  return (
    <aside className="disc-banner" aria-label={text}>
      <div className="wrap disc-banner-in">
        <p className="disc-banner-text">
          {before}
          <a className="disc-banner-cta" href={orderHref} target="_blank" rel="noopener">{cta}</a>
          {after}
        </p>
      </div>
    </aside>
  );
}

// شريط صفحات المتاجر (ليس عنواناً): يظهر فقط مع تفعيل الخصومات
export async function StoreDiscountStrip({ lang = "ar" }) {
  const d = await getDiscounts();
  if (!anyActiveDiscount(d, listPriceOf)) return null;
  const text = lang === "en" ? "Our December discounts: 80% off" : d.storeStripText;
  return (
    <p className="disc-strip" role="note">
      <span>{text}</span>
    </p>
  );
}
