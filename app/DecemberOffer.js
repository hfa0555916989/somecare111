import { formatPrice, packagePath, startsFrom } from "@/lib/service-packages";
import { prefix } from "@/lib/i18n";
import {
  DEC_OFFER_ORIGINAL,
  DEC_OFFER_PRICE,
  DEC_OFFER_SLUG,
  decemberOfferCopy,
} from "@/lib/december-offer";

// الشريط وأسعار العرض موجودة في HTML دائماً، وتظهر فقط عندما تكون الفئة dec-offer
// على الصفحة (يضبطها سكربت في الرأس حسب الساعة في الرياض، وأيضاً الخادم وقت الطلب).

export function DecemberOfferBanner({ lang = "ar", contactHref, className = "" }) {
  const t = decemberOfferCopy(lang);
  const detailsHref = packagePath(DEC_OFFER_SLUG, lang);
  const orderHref = contactHref || `${prefix(lang)}/contact`;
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
          <a className="btn btn-sm btn-ghost" href={orderHref}>
            {t.order}
          </a>
        </div>
      </div>
    </aside>
  );
}

export function OfferPrice({ slug, regular, unit = "", lang = "ar", note = true }) {
  const text = decemberOfferCopy(lang);
  const regularLabel = typeof regular === "number" ? formatPrice(regular) : String(regular ?? formatPrice(DEC_OFFER_ORIGINAL));
  if (slug !== DEC_OFFER_SLUG) {
    return (
      <>
        <strong>{regularLabel}</strong>
        {unit ? <span>{unit}</span> : null}
      </>
    );
  }
  return (
    <>
      <span className="price-regular">
        <strong>{regularLabel}</strong>
        {unit ? <span>{unit}</span> : null}
      </span>
      <span className="price-sale">
        <del>{formatPrice(DEC_OFFER_ORIGINAL)}</del>
        <strong>{formatPrice(DEC_OFFER_PRICE)}</strong>
        {unit ? <span>{unit}</span> : null}
        {note ? <small className="price-sale-note">{text.includeNote}</small> : null}
      </span>
    </>
  );
}

export function StartsFromOffer({ lang, cat, yearly }) {
  const en = lang === "en";
  const regular = startsFrom(cat);
  const suffix = yearly ? (en ? " a year" : " سنوياً") : "";
  const phrase = (n) => (en ? `starts from ${formatPrice(n)} SAR${suffix}` : `تبدأ من ${formatPrice(n)} ريال${suffix}`);
  if (cat !== "intro") return phrase(regular);
  return (
    <>
      <span className="price-regular">{phrase(regular)}</span>
      <span className="price-sale">{phrase(DEC_OFFER_PRICE)}</span>
    </>
  );
}
