import IntroLanding from "../../IntroLanding";
import { sitelinkMeta } from "@/lib/sitelinks";

export const dynamic = "force-dynamic";
// الرابط القديم (المتاجر والتطبيقات) يبقى يعمل ويعرض باقات الموقع التعريفي
export const metadata = sitelinkMeta("app-store-development", "en");

export default function Page() {
  return <IntroLanding lang="en" path="/app-store-development" />;
}
