import { formatPrice, packageBySlug, packagesIn } from "@/lib/service-packages";
import { priceStates } from "@/lib/package-offers";
import { getDiscounts, listPriceOf } from "@/lib/discounts-store";
import { anyActiveDiscount } from "@/lib/discounts";

// الأسعار الرسمية، وأي خصم مفعّل من لوحة التحكم (الخصومات) يظهر هنا فقط وقت تفعيله.

// سعر مخفَّض بتخطيط موحّد: السعر القديم مشطوب، والسعر الحالي تحته، ثم الشارة.
function PriceStack({ st, unit, lang, cls = "" }) {
  const en = lang === "en";
  return (
    <span className={"price-stack" + (cls ? ` ${cls}` : "")}>
      <del className="price-old">{formatPrice(st.list)}</del>
      <span className="price-now">
        <strong>{formatPrice(st.price)}</strong>
        {unit ? <span>{unit}</span> : null}
      </span>
      <span className="price-tag">{en ? `${st.percent}% off` : st.label}</span>
    </span>
  );
}

// السعر في البطاقات والصفحات. أي خصم يُقرأ من إعدادات «الخصومات» وقت الطلب.
export async function OfferPrice({ slug, regular, unit = "", lang = "ar" }) {
  const known = slug && packageBySlug(slug);
  const regularLabel = typeof regular === "number" ? formatPrice(regular) : String(regular ?? "");
  const plain = (
    <>
      <strong>{regularLabel}</strong>
      {unit ? <span>{unit}</span> : null}
    </>
  );
  if (!known) return plain;
  const { regular: reg } = priceStates(slug, await getDiscounts());
  return reg.kind === "plain" ? plain : <PriceStack st={reg} unit={unit} lang={lang} />;
}

// «تبدأ من» لفئة: باقة واحدة فسعرها ثابت، وأكثر من باقة فأقل سعر فيها
export async function StartsFromOffer({ lang, cat, yearly }) {
  const en = lang === "en";
  const discounts = await getDiscounts();
  const list = packagesIn(cat);
  const suffix = yearly ? (en ? " a year" : " سنوياً") : "";
  const phrase = (n) => {
    const price = formatPrice(n);
    if (list.length === 1) return en ? `${price} SAR${suffix}` : `${price} ريال${suffix}`;
    return en ? `starts from ${price} SAR${suffix}` : `تبدأ من ${price} ريال${suffix}`;
  };
  const reg = list.map((p) => priceStates(p.slug, discounts).regular).sort((a, b) => a.price - b.price)[0];
  if (reg.kind === "plain") return phrase(reg.price);
  return (
    <span className="price-stack price-stack-sm">
      <del className="price-old">{formatPrice(reg.list)}</del>
      <span className="price-now">
        <strong>{phrase(reg.price)}</strong>
      </span>
      <span className="price-tag">{en ? `${reg.percent}% off` : reg.label}</span>
    </span>
  );
}

// شريط الرئيسية: يظهر فقط والمفتاح العام للخصومات مفعّل وفيه خصم فعّال. النص قابل للتعديل من لوحة التحكم.
export async function DiscountBanner({ lang = "ar", orderHref }) {
  const d = await getDiscounts();
  if (!anyActiveDiscount(d, listPriceOf)) return null;
  const en = lang === "en";
  const text = en ? "Special discounts, contact us now" : d.bannerText;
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
  const text = lang === "en" ? "Special discounts" : d.storeStripText;
  return (
    <p className="disc-strip" role="note">
      <span>{text}</span>
    </p>
  );
}
