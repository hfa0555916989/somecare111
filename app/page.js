import { homeAlternates } from "./HomePage";
import LumenHome from "./lumen/LumenHome";

export const dynamic = "force-dynamic";

export const metadata = { alternates: homeAlternates("ar") };

// الصفحة الرئيسية بتصميم Lumen (رخصة MIT، انظر app/lumen/vendor/LICENSE)
export default function Home() {
  return <LumenHome lang="ar" />;
}
