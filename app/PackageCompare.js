import { getContent } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { CATEGORIES, isAnnualPlan, isYearly, packagePath, packagesIn, packageSpecs } from "@/lib/service-packages";
import { OfferPrice } from "./OfferPrice";
import { makeWaLink } from "./HomePage";

// جدول مقارنة باقات خدمة واحدة: السعر، والمواصفات، وكل ميزة ✓ أو —.
// كل باقة أعلى تشمل ما قبلها. «المتكاملة حسب المتطلبات» (إن وُجدت) عمود أخير بلا سعر ثابت.
export default async function PackageCompare({ cat, lang, current = "" }) {
  const c = CATEGORIES.find((x) => x.id === cat);
  const list = packagesIn(cat);
  if (!c || c.yearly || list.length < 2) return null;
  const en = lang === "en";
  const L = en ? "en" : "ar";
  const i = en ? 2 : 1;
  const content = localize(await getContent(), L);
  const wa = makeWaLink(content);
  const custom = c.custom || null;
  const cols = [
    ...list.map((p) => ({ key: p.slug, name: en ? p.en : p.ar, level: p.level, p, featured: !!p.featured })),
    ...(custom ? [{ key: "custom", name: en ? custom.en : custom.ar, level: custom.level, custom: true }] : []),
  ];
  // المواصفات بالترتيب نفسه في كل الباقات (الصفحات، اللغات، التعديلات، التسليم، الدعم)
  const specKeys = [];
  for (const p of list) for (const [k] of packageSpecs(p, L)) if (!specKeys.includes(k)) specKeys.push(k);
  const spec = (col, k) => {
    if (col.custom) return en ? "As agreed" : "حسب الاتفاق";
    const hit = packageSpecs(col.p, L).find((r) => r[0] === k);
    return hit ? hit[1] : "—";
  };
  const yes = <span className="cmp-yes" aria-label={en ? "Included" : "مشمول"}>✓</span>;
  const no = <span className="cmp-no" aria-label={en ? "Not included" : "غير مشمول"}>—</span>;
  const cls = (col) => [col.featured && "cmp-featured", col.key === current && "cmp-current"].filter(Boolean).join(" ") || undefined;
  const title = en ? `Compare ${c.en.toLowerCase()} packages` : `مقارنة باقات ${c.ar}`;

  return (
    <section className="cmp" id={`compare-${cat}`} aria-label={title}>
      <h3 className="cmp-title">{title}</h3>
      <div className="cmp-scroll" tabIndex={0} role="region" aria-label={title}>
        <table className={"cmp-table" + (cols.length >= 4 ? " cmp-wide" : "")}>
          <thead>
            <tr>
              <th scope="col" className="cmp-feat-h">{en ? "Package" : "الباقة"}</th>
              {cols.map((col) => (
                <th scope="col" key={col.key} className={cls(col)}>
                  {col.featured && <span className="cmp-badge">{en ? "Most requested" : "الأكثر طلباً"}</span>}
                  <span className="cmp-name">{col.name}</span>
                  <span className="cmp-price">
                    {col.custom ? <strong>{en ? custom.priceEn : custom.priceAr}</strong> : <OfferPrice slug={col.p.slug} regular={col.p.price} unit={isYearly(col.p) ? (en ? "SAR a year" : "ريال سنوياً") : en ? "SAR" : "ريال"} lang={L} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specKeys.map((k) => (
              <tr key={k} className="cmp-spec">
                <th scope="row">{k}</th>
                {cols.map((col) => (
                  <td key={col.key} className={cls(col)}>{spec(col, k)}</td>
                ))}
              </tr>
            ))}
            {c.features.map((f) => (
              <tr key={f[i]}>
                <th scope="row">{f[i]}</th>
                {cols.map((col) => (
                  <td key={col.key} className={cls(col)}>{col.level >= f[0] ? yes : no}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">{en ? "Domain, hosting and one year of support" : "دومين واستضافة ودعم فني لسنة"}</th>
              {cols.map((col) => (
                <td key={col.key} className={cls(col)}>{col.p && isAnnualPlan(col.p) ? no : yes}</td>
              ))}
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row"><span className="sr-only">{en ? "Details" : "التفاصيل"}</span></th>
              {cols.map((col) => (
                <td key={col.key} className={cls(col)}>
                  {col.custom ? (
                    <a className="cmp-link" href={wa(en ? `${c.en}: ${custom.en} package (quote)` : `${c.ar}: الباقة ${custom.ar} (عرض سعر)`)} target="_blank" rel="noopener">
                      {en ? "Request a quote" : "اطلب عرض سعر"}
                    </a>
                  ) : col.key === current ? (
                    <span className="cmp-here">{en ? "This package" : "هذه الباقة"}</span>
                  ) : (
                    <a className="cmp-link" href={packagePath(col.p, L)}>{en ? "Details" : "التفاصيل"}</a>
                  )}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="cmp-note">{en ? "Each package includes everything in the one before it." : "كل باقة تشمل كل ما في الباقة التي قبلها."}</p>
    </section>
  );
}
