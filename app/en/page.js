import { homeAlternates } from "../HomePage";
import LumenHome from "../lumen/LumenHome";

export const dynamic = "force-dynamic";

export const metadata = { alternates: homeAlternates("en") };

// النسخة الإنجليزية من الصفحة الرئيسية بتصميم Lumen
export default function HomeEn() {
  return <LumenHome lang="en" />;
}
