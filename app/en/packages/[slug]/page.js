import { notFound } from "next/navigation";
import PackageDetail, { packageMeta } from "../../../PackageDetail";
import { ROUTABLE_SLUGS } from "@/lib/service-packages";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return packageMeta(slug, "en");
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!ROUTABLE_SLUGS.includes(slug)) notFound();
  return <PackageDetail slug={slug} lang="en" />;
}
