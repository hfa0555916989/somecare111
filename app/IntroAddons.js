import { INTRO_ADDONS, addonPriceLabel } from "@/lib/service-packages";
import { Icon } from "./Icons";

// الخدمات الإضافية: منفصلة عن باقات الموقع التعريفي
export default function IntroAddons({ lang = "ar", heading = "h2" }) {
  const en = lang === "en";
  const H = heading;
  if (!INTRO_ADDONS.length) return null;
  return (
    <section className="tiers intro-addons" id="addons">
      <H className="sec-h3">{en ? "Add-on services" : "خدمات إضافية"}</H>
      <p className="sub">{en ? "Separate from the packages. Add any of them to your introductory website when you need it." : "منفصلة عن الباقات، وتضيف أياً منها لموقعك التعريفي عند الحاجة."}</p>
      <div className="addons">
        {INTRO_ADDONS.map((a) => (
          <div key={a.id} className="addon">
            <span className="ic-ring"><Icon name={a.icon} size={24} /></span>
            <div className="addon-txt">
              <h3>{en ? a.en : a.ar}</h3>
              <p>{en ? a.descEn : a.descAr}</p>
            </div>
            <span className="addon-price">{addonPriceLabel(a, lang)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
