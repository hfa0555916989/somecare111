import { permanentRedirect } from "next/navigation";

export const dynamic = "force-dynamic";

// صفحة الأمن السيبراني أُزيلت: الرابط القديم يتحول دائماً (308) للرئيسية العربية
export default function SecurityRemoved() {
  permanentRedirect("/");
}
