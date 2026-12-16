import { permanentRedirect } from "next/navigation";

export const dynamic = "force-dynamic";

// The cybersecurity page was removed: the old URL permanently redirects (308) to the English homepage
export default function SecurityRemovedEn() {
  permanentRedirect("/en");
}
