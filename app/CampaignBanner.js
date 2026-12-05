// شعار الحملة: «حرب تكسير الأسعار والجودة المثلى» (الرئيسية وصفحة الباقات)
export const CAMPAIGN_LINE = { ar: "حرب تكسير الأسعار والجودة المثلى", en: "The price-crushing war, with optimal quality" };

export default function CampaignBanner({ lang = "ar", compact = false }) {
  const text = CAMPAIGN_LINE[lang === "en" ? "en" : "ar"];
  return (
    <aside className={"campaign" + (compact ? " campaign-compact" : "")} aria-label={text}>
      <div className="wrap campaign-in">
        <span className="campaign-ic" aria-hidden="true">🔥</span>
        <p className="campaign-line">{text}</p>
      </div>
    </aside>
  );
}
