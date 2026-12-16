import LumenPackages from "../../lumen/LumenPackages";
import { sitelinkMeta } from "@/lib/sitelinks";

export const dynamic = "force-dynamic";
export const metadata = sitelinkMeta("packages", "en");

// تصميم Lumen الجديد
export default function Page() {
  return <LumenPackages lang="en" />;
}
