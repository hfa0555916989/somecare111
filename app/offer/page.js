import OfferLanding from "./OfferLanding";
import { OFFER_DESCRIPTION, OFFER_PATH, OFFER_TITLE } from "@/lib/offer-landing";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: OFFER_TITLE },
  description: OFFER_DESCRIPTION,
  keywords: "باقة الانطلاقة, موقع لنشاطك, تصميم موقع عربي وإنجليزي, لوحة تحكم, واتساب, خرائط قوقل, المطور حسن",
  alternates: { canonical: OFFER_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: OFFER_PATH,
    title: OFFER_TITLE,
    description: OFFER_DESCRIPTION,
    images: ["/images/brand-og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: OFFER_TITLE,
    description: OFFER_DESCRIPTION,
    images: ["/images/brand-og.png"],
  },
};

export default function OfferPage() {
  return <OfferLanding />;
}
