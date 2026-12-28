import { getContent } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { CATEGORIES, isAnnualPlan, isYearly, packagePath, packagesIn, packageSpecs } from "@/lib/service-packages";
import { OfferPrice } from "./OfferPrice";
import { makeWaLink } from "./HomePage";

// جدول مقارنة باقات خدمة واحدة: السعر، والمواصفات، وكل ميزة ✓ أو ✗.
// على الجوال تُعرض البطاقات بدل الجدول، لأن أعمدة الباقات تخرج عن الشاشة في الاتجاه من اليمين لليسار.
export default async function PackageCompare({ cat, lang, current = "" }) {
  const c = CATEGORIES.find((x) => x.id === cat);
  const list = packagesIn(cat);
  if (!c || c.yearly || list.length < 1) return null;
  const en = lang === "en";
  const L = en ? "en" : "ar";
  const i = en ? 2 : 1;
  const content = localize(await getContent(), L);
  const wa = makeWaLink(content);
  const custom = c.custom || null;
  const cols = [
    ...list.map((p) => ({ key: p.slug, name: en ? p.en : p.ar, level: p.level, p, featured: !!p.featured, badge: p.badge })),
    ...(custom ? [{ key: "custom", name: en ? custom.en : custom.ar, level: custom.level, custom: true }] : []),
  ];
  const specKeys = [];
  for (const p of list) for (const [k] of packageSpecs(p, L)) if (!specKeys.includes(k)) specKeys.push(k);
  const spec = (col, k) => {
    if (col.custom) return en ? "As agreed" : "حسب الاتفاق";
    const hit = packageSpecs(col.p, L).find((r) => r[0] === k);
    return hit ? hit[1] : "—";
  };
  const yes = <span className="cmp-yes" aria-label={en ? "Included" : "مشمول"}>✓</span>;
  const no = <span className="cmp-no" aria-label={en ? "Not included" : "غير مشمول"}>✗</span>;
  const cls = (col) => [col.featured && "cmp-featured", col.key === current && "cmp-current"].filter(Boolean).join(" ") || undefined;
  const title = en ? `Compare ${c.en.toLowerCase()} packages` : `مقارنة باقات ${c.ar}`;
  const domainLabel = en ? "Domain, hosting and one year of support" : "دومين واستضافة ودعم فني لسنة";
  const price = (col) => (
    <span className="cmp-price">
      {col.custom ? (
        <strong>{en ? custom.priceEn : custom.priceAr}</strong>
      ) : (
        <OfferPrice slug={col.p.slug} regular={col.p.price} unit={isYearly(col.p) ? (en ? "SAR a year" : "ريال سنوياً") : en ? "SAR" : "ريال"} lang={L} />
      )}
    </span>
  );
  const included = (col, level) => (col.level >= level ? yes : no);
  const domain = (col) => (col.p && isAnnualPlan(col.p) ? no : yes);
  const compareRows = Array.isArray(c.compareRows) ? c.compareRows : null;
  const rowValue = (col, row) => {
    if (col.custom) return en ? "As agreed" : "حسب الاتفاق";
    if (row.values) {
      const hit = row.values[col.key];
      return hit ? hit[en ? 1 : 0] : "—";
    }
    return row.yes?.includes(col.key) ? yes : no;
  };
  const action = (col) =>
    col.custom ? (
      <a className="cmp-link" href={wa(en ? `${c.en}: ${custom.en} package (quote)` : `${c.ar}: الباقة ${custom.ar} (عرض سعر)`)} target="_blank" rel="noopener">
        {en ? "Request a quote" : "اطلب عرض سعر"}
      </a>
    ) : col.key === current ? (
      <span className="cmp-here">{en ? "This package" : "هذه الباقة"}</span>
    ) : (
      <a className="cmp-link" href={packagePath(col.p, L)}>{en ? "Details" : "التفاصيل"}</a>
    );
  const rows = compareRows
    ? compareRows.map((row) => ({ key: en ? row.en : row.ar, label: en ? row.en : row.ar, value: (col) => rowValue(col, row) }))
    : [
        ...specKeys.map((k) => ({ key: k, label: k, value: (col) => spec(col, k) })),
        ...c.features.map((f) => ({ key: f[i], label: f[i], value: (col) => included(col, f[0]) })),
        ...(cat === "intro" ? [] : [{ key: "domain", label: domainLabel, value: domain }]),
      ];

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
                  {col.featured && <span className="cmp-badge">{col.badge ? col.badge[en ? 1 : 0] : en ? "Most requested" : "الأكثر طلباً"}</span>}
                  <span className="cmp-name">{col.name}</span>
                  {price(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows
              ? compareRows.map((row) => (
                  <tr key={en ? row.en : row.ar}>
                    <th scope="row">{en ? row.en : row.ar}</th>
                    {cols.map((col) => (
                      <td key={col.key} className={cls(col)}>{rowValue(col, row)}</td>
                    ))}
                  </tr>
                ))
              : (
                <>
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
                        <td key={col.key} className={cls(col)}>{included(col, f[0])}</td>
                      ))}
                    </tr>
                  ))}
                  {cat !== "intro" && (
                    <tr>
                      <th scope="row">{domainLabel}</th>
                      {cols.map((col) => (
                        <td key={col.key} className={cls(col)}>{domain(col)}</td>
                      ))}
                    </tr>
                  )}
                </>
              )}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row"><span className="sr-only">{en ? "Details" : "التفاصيل"}</span></th>
              {cols.map((col) => (
                <td key={col.key} className={cls(col)}>{action(col)}</td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="cmp-cards">
        {cols.map((col) => (
          <article key={col.key} className={["cmp-card", cls(col)].filter(Boolean).join(" ")}>
            <header className="cmp-card-head">
              {col.featured && <span className="cmp-badge">{col.badge ? col.badge[en ? 1 : 0] : en ? "Most requested" : "الأكثر طلباً"}</span>}
              <h4 className="cmp-name">{col.name}</h4>
              {price(col)}
            </header>
            <dl className="cmp-card-rows">
              {rows.map((row) => (
                <div className="cmp-row" key={row.key}>
                  <dt>{row.label}</dt>
                  <dd>{row.value(col)}</dd>
                </div>
              ))}
            </dl>
            <div className="cmp-card-foot">{action(col)}</div>
          </article>
        ))}
      </div>
      <p className="cmp-note">{en
        ? "The Individuals package is strictly for personal profiles only. Companies, establishments, and commercial businesses fall under the Companies package."
        : "باقة الأفراد مخصصة للملفات الشخصية فقط، أما المؤسسات والشركات والأنشطة التجارية فتندرج ضمن باقة الشركات."}</p>
    </section>
  );
}
