// يعرض ~~نص~~ ورموز الشطب المدمجة (U+0336) كنص مشطوب <del> بخط واضح فوق الكلمة كاملة.
// الرمز المدمج يُرسم فوق حرف واحد بحسب الخط فيظهر مكسوراً، لذلك نحوّله إلى <del>.
const COMBINING = /((?:[^\u0336\n]\u0336)+)/;

function pieces(text) {
  const out = [];
  String(text ?? "")
    .split(/(~~[^~]+~~)/)
    .forEach((part, i) => {
      if (/^~~[^~]+~~$/.test(part)) return out.push({ del: true, text: part.slice(2, -2) });
      part.split(COMBINING).forEach((seg, j) => {
        if (!seg) return;
        if (j % 2 === 1) out.push({ del: true, text: seg.replace(/\u0336/g, "") });
        else out.push({ del: false, text: seg });
      });
    });
  return out;
}

export function hasStrike(text) {
  return /~~[^~]+~~/.test(String(text ?? "")) || /[^\u0336\n]\u0336/.test(String(text ?? ""));
}

// استعمله على أي نص: يرجع النص كما هو إن لم يحتو علامات شطب
export function R(text) {
  if (typeof text !== "string" || !hasStrike(text)) return text;
  return pieces(text).map((p, i) => (p.del ? <del key={i} className="doc-del">{p.text}</del> : <span key={i}>{p.text}</span>));
}
