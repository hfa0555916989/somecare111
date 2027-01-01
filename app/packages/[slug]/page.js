import { notFound, permanentRedirect } from "next/navigation";
import PackageDetail, { packageMeta } from "../../PackageDetail";
import { REMOVED_PACKAGE_SLUGS, ROUTABLE_SLUGS } from "@/lib/service-packages";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  // الباقات المُزالة (الأفراد والأساسية والأعمال): الرابط يحوّل دائماً إلى صفحة الباقات
  if (REMOVED_PACKAGE_SLUGS.has(slug) || slug === "website-official-pro" || slug === "website-premium") permanentRedirect("/packages");
  return packageMeta(slug, "ar");
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (REMOVED_PACKAGE_SLUGS.has(slug) || slug === "website-official-pro" || slug === "website-premium") permanentRedirect("/packages");
  if (!ROUTABLE_SLUGS.includes(slug)) notFound();
  return <PackageDetail slug={slug} lang="ar" />;
}
