import { prefix } from "@/lib/i18n";

// زر واضح لصفحة كل الباقات. يُوضع تحت أي باقة أو مجموعة باقات لفئة واحدة.
export default function AllPackagesButton({ lang }) {
  const en = lang === "en";
  return (
    <p className="pk-all">
      <a className="btn pk-all-btn" href={`${prefix(lang)}/packages`}>
        {en ? "View all packages" : "عرض كل الباقات"}
      </a>
    </p>
  );
}
