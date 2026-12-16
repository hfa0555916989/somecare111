import { getContent } from "@/lib/content";
import { localize, prefix } from "@/lib/i18n";
import { SPECIALTY } from "@/lib/service-packages";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { makeWaLink, WaIcon } from "./HomePage";
import PackageTiers from "./PackageTiers";
import IntroAddons from "./IntroAddons";
import AllPackagesButton from "./AllPackagesButton";
import SbcCertificateBadge from "./SbcCertificateBadge";

// صفحة لرابط قديم لخدمة لم تعد تُقدَّم: الرابط يبقى يعمل ويعرض باقات الموقع التعريفي
export default async function IntroLanding({ lang = "ar", path = "/" }) {
  const c = localize(await getContent(), lang);
  const en = c.lang === "en";
  const wa = makeWaLink(c);
  const home = prefix(c.lang) || "/";
  const h1 = en ? "Introductory website design" : "تصميم المواقع التعريفية";
  return (
    <>
      <SiteHeader c={c} icon={<WaIcon size={18} />} altPath={path} />
      <main className="page-main">
        <div className="wrap">
          <nav className="crumbs" aria-label={en ? "Breadcrumb" : "مسار التنقل"}>
            <a href={home}>{en ? "Home" : "الرئيسية"}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{h1}</span>
          </nav>
          <h1>{h1}</h1>
          <p className="hero-specialty">{en ? SPECIALTY.en : SPECIALTY.ar}</p>
          <p className="sub">
            {en
              ? "We now specialize in introductory websites only. Choose one of the two packages below; add-on services are separate."
              : "نتخصص الآن في المواقع التعريفية فقط. اختر إحدى الباقتين، والخدمات الإضافية منفصلة عنهما."}
          </p>
          <SbcCertificateBadge lang={c.lang} compact variant="page" />
          <PackageTiers lang={c.lang} />
          <IntroAddons lang={c.lang} />
          <AllPackagesButton lang={c.lang} />
          <p className="page-cta">
            <a className="btn" href={wa(en ? "Introductory website" : "موقع تعريفي")} target="_blank" rel="noopener">
              <WaIcon size={18} /> {en ? "Order your introductory website" : "اطلب موقعك التعريفي"}
            </a>
          </p>
        </div>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
