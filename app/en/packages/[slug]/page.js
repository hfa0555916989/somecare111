import { notFound, permanentRedirect } from "next/navigation";
import PackageDetail, { packageMeta } from "../../../PackageDetail";
import { REMOVED_PACKAGE_SLUGS, ROUTABLE_SLUGS } from "@/lib/service-packages";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  // Removed packages (Individuals, Basic and Business): the link always redirects to the packages page
  if (REMOVED_PACKAGE_SLUGS.has(slug) || slug === "website-official-pro" || slug === "website-premium") permanentRedirect("/en/packages");
  return packageMeta(slug, "en");
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (REMOVED_PACKAGE_SLUGS.has(slug) || slug === "website-official-pro" || slug === "website-premium") permanentRedirect("/en/packages");
  if (!ROUTABLE_SLUGS.includes(slug)) notFound();
  return <PackageDetail slug={slug} lang="en" />;
}
