import AllPackagesButton from "./AllPackagesButton";
import { PUBLIC_PACKAGES } from "@/lib/public-packages";

export default function PriceAddendum({ lang = "ar" }) {
  const en = lang === "en";
  const p = PUBLIC_PACKAGES[0];
  const title = en ? "Current price" : "السعر الحالي";
  return (
    <section className="offer-band" id="current-offer" aria-labelledby="current-offer-title">
      <div className="offer-card">
        <h2 id="current-offer-title">{title}</h2>
        <ul className="offer-rows">
          <li>
            <span className="offer-label">{p.title[en ? 1 : 0]}</span>
            <strong>{p.price.toLocaleString("en-US")}{en ? " SAR" : " ريال"}</strong>
            <p>{p.cardFeatures[en ? "en" : "ar"].join(en ? ". " : "، ")}</p>
          </li>
        </ul>
        <p className="offer-policy">{en ? "One package, paid once." : "باقة واحدة، تُدفع مرة واحدة."}</p>
        <AllPackagesButton lang={en ? "en" : "ar"} />
      </div>
    </section>
  );
}
