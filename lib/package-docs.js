// عرض السعر والعقد الشامل من الباقة نفسها: يكتب كل البنود والمواصفات والدفعات والشروط تلقائياً،
// فلا يُدخل حسن إلا بيانات العميل. المصدر الوحيد للأسعار والمواصفات: lib/service-packages.js
import {
  APP_REVIEW_NOTE, LOCAL_HOSTING_ADDON, REVISION_NOTE, SITE_DOMAIN, SUPPORT_TERMS, addonSection, categoryOf, formatPrice, isAnnualPlan, isYearly, localHostingSection, packageForDoc,
  packageDocParts, packageIncluded, packagePath, packageTitle, startsFrom,
} from "./service-packages.js";
import { paymentPlan } from "./quote-defaults.js";
import { packageDocPartsForOffer, packageSellPrice } from "./package-offers.js";

const site = `https://www.${SITE_DOMAIN}`;
const clean = (v) => String(v ?? "").trim();
const today = () => new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(0, 10);

// ما يُسلَّم للعميل حسب الخدمة
const baseCat = (p) => String(p.cat || "").replace(/^legacy-/, "");

function deliverables(p, extras = []) {
  if (p.included) {
    const includedText = packageIncluded(p, "ar").join(" ");
    const dash = extras.includes("site-dashboard") || /لوحة تحكم/.test(includedText);
    const out = ["موقع رسمي يعمل على النطاق الخاص بالطرف الثاني، على استضافة مشمولة للسنة الأولى، بكل المواصفات المذكورة في الملحق الفني."];
    if (dash) out.push("لوحة تحكم للموقع بحساب مدير يُسلَّم للطرف الثاني.");
    if (extras.includes("official-email") || /إيميل رسمي|بريد رسمي|بريد إلكتروني رسمي/.test(includedText)) {
      out.push("ربط إيميل رسمي على نطاق الطرف الثاني.");
    }
    if (extras.includes("local-hosting-sa-domain")) out.push("استضافة محلية ونطاق سعودي بدل الاستضافة العالمية.");
    out.push("شهادة الأمان SSL، وضبط تحسين محركات البحث الأساسي.");
    if (dash) out.push("شرح مختصر لاستخدام لوحة التحكم عند التسليم.");
    return out;
  }
  const what = { store: "متجر إلكتروني", service: p.apps && !p.legacy ? "موقع مع تطبيقين iOS وAndroid" : "موقع خدمي", property: "نظام إدارة أملاك", systems: "نظام إدارة أعمال" }[baseCat(p)] || "موقع تعريفي";
  const out = [
    `${what} يعمل على النطاق الخاص بالطرف الثاني، بكل المواصفات المذكورة في الملحق الفني.`,
    "لوحة تحكم بحساب مدير بصلاحيات كاملة يُسلَّم للطرف الثاني.",
  ];
  if (p.apps) out.push("تطبيقا iOS وAndroid يُرفعان للمراجعة في App Store وGoogle Play على حساب المطوّر الخاص بالطرف الثاني.");
  out.push("ربط النطاق وشهادة الأمان SSL، وضبط تحسين محركات البحث الأساسي.");
  out.push("شرح مختصر لاستخدام لوحة التحكم عند التسليم.");
  return out;
}

const fmt = (n) => formatPrice(Math.round(Number(n) || 0));

// بنود عرض السعر
function quoteTerms(p, validDays, { addon = false } = {}) {
  const yearly = isYearly(p);
  const annual = isAnnualPlan(p);
  return [
    `صلاحية العرض: ${validDays} يوماً من تاريخه، وبعدها تُراجع الأسعار.`,
    annual
      ? "الدفع: قيمة السنة كاملة مقدّماً، بلا خيار شهري، بالتحويل البنكي على الحساب الموضح في هذه الوثيقة فقط، ثم تتجدد سنوياً مقدّماً."
      : yearly
        ? "الدفع: قيمة الباقة السنوية كاملة مقدّماً، بالتحويل البنكي على الحساب الموضح في هذه الوثيقة فقط."
        : "الدفع: حسب جدول الدفعات في هذه الوثيقة، بالتحويل البنكي على الحساب الموضح فيها فقط.",
    ...(annual ? [`مدة الباقة: ${p.term[0]}. تسليم الموقع خلال ${p.delivery[0]} من استلام الدفعة والمحتوى، ومدة التسليم لا تغيّر مدة الباقة السنوية.`] : []),
    ...(yearly && !annual ? [SUPPORT_TERMS.ar] : []),
    ...(p.revisions ? [`التعديلات: ${p.revisions[0]}. ${REVISION_NOTE.ar}`] : p.edits ? [`التعديلات الصغيرة: ${p.edits[0]}. ${REVISION_NOTE.ar}`] : []),
    addon
      ? `${LOCAL_HOSTING_ADDON.ar} مشمولة في هذا العرض بـ ${fmt(LOCAL_HOSTING_ADDON.price)} ريال سنوياً، وتُدفع مقدّماً مع الباقة.`
      : annual
        ? "الدومين والاستضافة المحلية والبريد الرسمي غير مشمولة، ومتاحة كإضافة بـ 4,500 ريال سنوياً."
        : "",
    "أي ميزة جديدة خارج مواصفات الباقة تُسعّر بشكل منفصل قبل تنفيذها.",
    ...(p.apps ? [APP_REVIEW_NOTE.ar] : []),
    `تفاصيل الباقة الكاملة منشورة على الموقع الرسمي: ${site}${packagePath(p)}`,
    "عند الموافقة على هذا العرض يُصدر العقد بنفس البيانات والمواصفات.",
  ].filter(Boolean);
}

// بنود العقد الشامل لباقة تنفيذ (موقع أو متجر أو موقع خدمي)
function buildContractTerms(p, client, payments, extras = []) {
  const intro = !!p.included;
  const what = baseCat(p) === "store" ? "المتجر" : ["property", "systems"].includes(baseCat(p)) ? "النظام" : "الموقع";
  const name = client.project ? `«${client.project}»` : "";
  const pays = payments.map((x) => `${x.title}: ${fmt(x.amount)} ريال ${x.when}`).join("؛ ");
  return [
    `موضوع العقد: يلتزم الطرف الأول بتنفيذ ${packageTitle(p, "ar")}${name ? ` باسم ${name}` : ""} للطرف الثاني، وفق نطاق العمل والملحق الفني المرفق، والملحق جزء لا يتجزأ من هذا العقد.`,
    `المخرجات: ${deliverables(p, extras).join(" ")}`,
    `مدة التنفيذ: ${p.delivery[0]}، تبدأ من تاريخ استلام الدفعة الأولى والمحتوى والبيانات اللازمة، ولا تُحتسب فترات تأخر الطرف الثاني في الرد أو تسليم المحتوى.`,
    ...(p.apps ? [`نشر التطبيقات: ${APP_REVIEW_NOTE.ar} ومدة المراجعة لا تُحتسب ضمن مدة التنفيذ، ورسوم حسابات المطوّرين في آبل وقوقل على الطرف الثاني.`] : []),
    `الدفعات: ${pays}. السداد بالتحويل البنكي على الحساب المعتمد في هذا العقد فقط، ولا يبدأ التنفيذ قبل الدفعة الأولى.`,
    `التعديلات: ${p.revisions ? p.revisions[0] : "حسب الباقة"}. ${REVISION_NOTE.ar}`,
    intro
      ? "التزامات الطرف الثاني: تسليم المحتوى والصور والبيانات في وقتها، والرد على طلبات الاعتماد خلال مدة معقولة. المساعدة في المحتوى والهوية جزئية فقط."
      : "التزامات الطرف الثاني: تسليم المحتوى والصور والبيانات في وقتها، وفتح حسابات بوابات الدفع وشركات الشحن وحسابات المطوّرين باسمه عند الحاجة، والرد على طلبات الاعتماد خلال مدة معقولة.",
    intro
      ? "الاستضافة والتحديثات: استضافة للموقع، وتحديثات أمنية مستمرة. أي تطوير أو ميزة جديدة بعد التسليم، أو خدمة إضافية غير مذكورة في هذا العقد، تكون بعرض سعر منفصل."
      : `الدعم الفني: ${p.support[0]} من تاريخ التسليم، ويشمل إصلاح الأعطال والاستضافة والتحديثات الأمنية. بعد السنة الأولى يكون التجديد اختيارياً بباقة الدعم الفني السنوي المنشورة في الموقع (${fmt(startsFrom("support"))} ريال سنوياً).`,
    "التأخر في السداد: إذا تأخر سداد أي مبلغ مستحق يتوقف الدعم الفني بعد 7 أيام من تاريخ الاستحقاق، ويتوقف " + what + " بعد 15 يوماً، ويعود العمل فور السداد.",
    `الضمان وإصلاح الأعطال: يصلح الطرف الأول دون مقابل أي خلل برمجي في ما تم تسليمه طوال مدة الدعم، ولا يشمل ذلك الأعطال الناتجة عن تعديل الطرف الثاني أو طرف ثالث على الكود، أو عن توقف خدمات خارجية${intro ? "" : " (بوابات الدفع والشحن والمتاجر)"}.`,
    `الملكية والتسليم: تنتقل ملكية ${what} والمحتوى والبيانات والنطاق${p.apps ? " والتطبيقات" : ""} للطرف الثاني بعد سداد كامل المستحقات${intro && !extras.includes("site-dashboard") && !/لوحة تحكم/.test(packageIncluded(p, "ar").join(" ")) ? "" : "، ويُسلَّم له حساب الإدارة بصلاحيات كاملة"}.`,
    "السرية: يلتزم الطرفان بالحفاظ على سرية البيانات والمعلومات المتبادلة بينهما، وعدم استخدامها لغير أغراض هذا العقد، ويستمر هذا الالتزام بعد انتهائه.",
    "الإنهاء: لكل طرف إنهاء العقد إذا أخلّ الطرف الآخر بالتزام جوهري ولم يعالجه خلال 15 يوماً من إشعاره كتابياً. وإذا ألغى الطرف الثاني العقد بعد بدء التنفيذ فلا تُسترد الدفعة الأولى، ويستحق الطرف الأول قيمة ما أُنجز حتى تاريخ الإلغاء.",
    "القانون الواجب التطبيق: يخضع هذا العقد لأنظمة المملكة العربية السعودية، ويُحل أي خلاف ودياً، فإن تعذّر فتختص به الجهات القضائية المختصة في المملكة.",
    "التوقيع: قبول الطرف الثاني لهذا العقد إلكترونياً عبر رابطه في الموقع الرسمي يُعد توقيعاً ملزماً للطرفين، ونسخة العقد المحفوظة على الموقع هي المرجع.",
  ];
}

// بنود عقد الباقة السنوية (باقة الشركات): المدة سنة، والدفع مقدّم، وتسليم الموقع بند داخل السنة لا بدل عنها
function annualContractTerms(p, client, payments, { addon = false } = {}) {
  const name = client.project ? `«${client.project}»` : "";
  const pays = payments.map((x) => `${x.title}: ${fmt(x.amount)} ريال ${x.when}`).join("؛ ");
  const what = "الموقع";
  return [
    `موضوع العقد: يلتزم الطرف الأول بتقديم ${packageTitle(p, "ar")}${name ? ` لمشروع ${name}` : ""} للطرف الثاني لمدة سنة، وفق نطاق العمل والملحق الفني المرفق، والملحق جزء لا يتجزأ من هذا العقد.`,
    `المدة والتجديد: ${p.term[0]}. لا يوجد خيار دفع شهري. تتجدد الباقة سنوياً بنفس السعر ما لم يُتفق كتابةً على غيره قبل التجديد.`,
    `تسليم الموقع: يُسلَّم الموقع بكل مميزات الباقة المتقدمة خلال ${p.delivery[0]} من تاريخ استلام الدفعة الأولى والمحتوى والبيانات اللازمة، ولا تُحتسب فترات تأخر الطرف الثاني في الرد أو تسليم المحتوى. مدة التسليم لا تغيّر مدة الباقة، ومدتها سنة كاملة من تاريخ السداد.`,
    `المخرجات خلال السنة: ${p.support[0]}، و${p.revisions[0]}، وإحصائيات متقدمة وتقرير شهري مع توصيات، وحماية ونسخ احتياطي ومتابعة دائمة، مع لوحة تحكم وشرح مختصر لاستخدامها عند التسليم.`,
    `الدفعات: ${pays}. السداد سنوي مقدّم بالتحويل البنكي على الحساب المعتمد في هذا العقد فقط، ولا يبدأ التنفيذ قبل الدفعة.`,
    `التعديلات: ${p.revisions[0]}. ${REVISION_NOTE.ar}`,
    addon
      ? `${LOCAL_HOSTING_ADDON.ar}: ${LOCAL_HOSTING_ADDON.desc.ar} وهي مشمولة في هذا العقد بـ ${fmt(LOCAL_HOSTING_ADDON.price)} ريال سنوياً تُدفع مقدّماً مع الباقة.`
      : "الدومين والاستضافة المحلية والبريد الرسمي غير مشمولة، ومتاحة كإضافة بـ 4,500 ريال سنوياً.",
    "التزامات الطرف الثاني: تسليم المحتوى والصور والبيانات في وقتها، والرد على طلبات الاعتماد خلال مدة معقولة.",
    `الدعم الفني: ${p.support[0]} طوال السنة المدفوعة، وسرعة الرد: ${p.response[0]}.`,
    `التأخر في التجديد: إذا لم تُسدَّد سنة التجديد قبل نهاية السنة المدفوعة يتوقف الدعم والتعديلات والتقرير والمتابعة بعد انتهائها، ويعود العمل فور السداد. لا يُوقف ${what} بسبب تأخر التجديد إلا بعد إشعار الطرف الثاني.`,
    "الضمان وإصلاح الأعطال: يصلح الطرف الأول دون مقابل أي خلل برمجي في ما تم تسليمه طوال مدة الباقة، ولا يشمل ذلك الأعطال الناتجة عن تعديل الطرف الثاني أو طرف ثالث على الكود، أو عن توقف خدمات خارجية.",
    addon
      ? `الملكية والتسليم: تنتقل ملكية ${what} والمحتوى والبيانات والدومين للطرف الثاني بعد سداد كامل المستحقات، لأن الدومين داخل الإضافة، ويُسلَّم له حساب الإدارة بصلاحيات كاملة.`
      : `الملكية والتسليم: تنتقل ملكية ${what} والمحتوى والبيانات للطرف الثاني بعد سداد كامل المستحقات. الدومين غير مشمول في هذا العقد، ويُسلَّم له حساب الإدارة بصلاحيات كاملة.`,
    "السرية: يلتزم الطرفان بالحفاظ على سرية البيانات والمعلومات المتبادلة بينهما، وعدم استخدامها لغير أغراض هذا العقد، ويستمر هذا الالتزام بعد انتهائه.",
    "الإنهاء: لكل طرف إنهاء العقد إذا أخلّ الطرف الآخر بالتزام جوهري ولم يعالجه خلال 15 يوماً من إشعاره كتابياً. وإذا ألغى الطرف الثاني العقد بعد بدء التنفيذ فلا تُسترد الدفعة السنوية عن السنة الجارية، ويستحق الطرف الأول قيمة ما أُنجز حتى تاريخ الإلغاء.",
    "القانون الواجب التطبيق: يخضع هذا العقد لأنظمة المملكة العربية السعودية، ويُحل أي خلاف ودياً، فإن تعذّر فتختص به الجهات القضائية المختصة في المملكة.",
    "التوقيع: قبول الطرف الثاني لهذا العقد إلكترونياً عبر رابطه في الموقع الرسمي يُعد توقيعاً ملزماً للطرفين، ونسخة العقد المحفوظة على الموقع هي المرجع.",
  ];
}

// بنود عقد باقة الدعم الفني السنوية
function supportContractTerms(p, client) {
  const name = client.project ? ` لمتجر «${client.project}»` : " لمتجر الطرف الثاني";
  return [
    `موضوع العقد: يلتزم الطرف الأول بتقديم ${packageTitle(p, "ar")}${name} لمدة سنة، وفق المواصفات في الملحق الفني، والملحق جزء لا يتجزأ من هذا العقد.`,
    `المدة والتجديد: ${p.term[0]}. السنة الأولى من الدعم مجانية مع كل متجر، وهذه الباقة تبدأ من السنة الثانية، وتتجدد سنوياً بنفس السعر ما لم يُتفق على غيره.`,
    `سرعة الرد: ${p.response[0]}.`,
    ...(p.edits ? [`التعديلات الصغيرة: ${p.edits[0]}. ${REVISION_NOTE.ar}`] : [`${REVISION_NOTE.ar}`]),
    `الدفع: ${fmt(p.price)} ريال سنوياً تُدفع كاملة مقدّماً بالتحويل البنكي على الحساب المعتمد في هذا العقد فقط.`,
    `التأخر في السداد: ${SUPPORT_TERMS.ar.replace(/^الدفع مقدّم سنوياً\. /, "")} ويعود العمل فور السداد.`,
    "غير مشمول: تطوير ميزات جديدة، ورسوم بوابات الدفع وشركات الشحن، ورسوم حسابات المطوّرين في آبل وقوقل.",
    "التزامات الطرف الثاني: إرسال الطلبات عبر واتساب المعتمد، وعدم تعديل الكود أو إعطاء صلاحيات لطرف ثالث دون إبلاغ الطرف الأول.",
    "السرية: يلتزم الطرفان بالحفاظ على سرية البيانات والمعلومات المتبادلة بينهما، ويستمر هذا الالتزام بعد انتهاء العقد.",
    "الإنهاء: لكل طرف إيقاف التجديد بإشعار قبل نهاية السنة بـ 15 يوماً على الأقل، ولا تُسترد قيمة السنة الجارية بعد بدايتها.",
    "القانون الواجب التطبيق: يخضع هذا العقد لأنظمة المملكة العربية السعودية، ويُحل أي خلاف ودياً، فإن تعذّر فتختص به الجهات القضائية المختصة في المملكة.",
    "التوقيع: قبول الطرف الثاني لهذا العقد إلكترونياً عبر رابطه في الموقع الرسمي يُعد توقيعاً ملزماً للطرفين.",
  ];
}

/**
 * يبني وثيقة كاملة (عرض سعر أو عقد) من الباقة وبيانات العميل فقط.
 * input: { type, slug, client: {name, company, phone, email, city, address, idNumber, project},
 *          discount, discountType, notes, customFeatures, validDays, vatRate, ref }
 */
export function buildPackageDoc(input = {}) {
  const p = packageForDoc(String(input.slug || ""));
  if (!p) return null;
  const type = input.type === "contract" ? "contract" : "quote";
  const yearly = isYearly(p);
  const annual = isAnnualPlan(p);
  const addon = annual && !!input.addon;
  const parts = packageDocPartsForOffer(p, { customFeatures: input.customFeatures }, Date.now(), input.discounts);
  const sell = packageSellPrice(p, Date.now(), input.discounts);
  // خصم لوحة التحكم: البند بالسعر الأصلي، والخصم سطر مستقل، والإجمالي بعد الخصم
  const pkgDisc = parts.discount || null;
  const userDisc = Math.max(0, Number(input.discount) || 0);
  const userPct = input.discountType === "percent";
  // خصم يدوي بالنسبة فوق خصم الباقة: نثبّت سعر الخصم في البند ثم تُطبَّق النسبة عليه
  const bakeDisc = pkgDisc && userDisc > 0 && userPct;
  if (bakeDisc) parts.sections[0] = { ...parts.sections[0], price: pkgDisc.price };
  const c = input.client || {};
  const client = {
    name: clean(c.name), company: clean(c.company), idNumber: clean(c.idNumber), phone: clean(c.phone),
    email: clean(c.email), city: clean(c.city), address: clean(c.address), project: clean(c.project),
  };
  const validDays = type === "quote" ? Math.max(1, Number(input.validDays) || 15) : 0;
  const notes = clean(input.notes);
  const kind = type === "contract" ? "عقد" : "عرض سعر";
  const title = parts.title;
  const doc = {
    type,
    number: "",
    date: today(),
    validDays,
    title,
    subtitle: client.project ? `${yearly && !annual ? "المتجر" : "المشروع"}: ${client.project}` : "",
    intro: annual
      ? addon
        ? `${kind} لباقة ${title} بسعر ${fmt(p.price)} ريال سنوياً، مع ${LOCAL_HOSTING_ADDON.ar} بـ ${fmt(LOCAL_HOSTING_ADDON.price)} ريال سنوياً. المجموع ${fmt(p.price + LOCAL_HOSTING_ADDON.price)} ريال يُدفع مقدّماً، بلا خيار شهري، بالمواصفات الكاملة في الملحق.`
        : `${kind} لباقة ${title} بسعر ${fmt(p.price)} ريال سنوياً تُدفع مقدّماً، بلا خيار شهري، بالمواصفات الكاملة في الملحق.`
      : yearly
      ? pkgDisc
        ? `${kind} لباقة ${title} بسعرها الأصلي ${fmt(pkgDisc.list)} ريال سنوياً مع ${pkgDisc.label} (${fmt(pkgDisc.amount)} ريال)، فيكون السعر بعد الخصم ${fmt(pkgDisc.price)} ريال تُدفع مقدّماً، بالمواصفات الكاملة في الملحق.`
        : `${kind} لباقة ${title} بسعر ${fmt(sell)} ريال سنوياً تُدفع مقدّماً، بالمواصفات الكاملة في الملحق.`
      : pkgDisc
        ? `${kind} لباقة ${title} بسعرها الأصلي ${fmt(pkgDisc.list)} ريال مع ${pkgDisc.label} (${fmt(pkgDisc.amount)} ريال)، فيكون السعر بعد الخصم ${fmt(pkgDisc.price)} ريال تُدفع مرة واحدة، بالمواصفات الكاملة في الملحق.`
      : `${kind} لباقة ${title} بسعر ${fmt(sell)} ريال تُدفع مرة واحدة، بالمواصفات الكاملة في الملحق.`,
    client,
    sections: parts.sections,
    discount: bakeDisc ? userDisc : pkgDisc ? pkgDisc.amount + userDisc : userDisc,
    discountType: userPct && (!pkgDisc || bakeDisc) ? "percent" : "amount",
    vatRate: Math.max(0, Number(input.vatRate) || 0),
    recurring: annual
      ? [`تتجدد سنوياً بمبلغ ${fmt(p.price + (addon ? LOCAL_HOSTING_ADDON.price : 0))} ريال، وتُدفع مقدّماً. لا يوجد دفع شهري.`]
      : yearly
        ? [`تتجدد الباقة سنوياً بمبلغ ${fmt(p.price)} ريال، وتُدفع مقدّماً.`]
        : [],
    support: parts.support,
    payments: [],
    duration: parts.duration,
    terms: [],
    annex: parts.annex,
    attachments: [{ title: `صفحة الباقة على الموقع: ${title}`, url: `${site}${packagePath(p)}` }],
    ref: clean(input.ref),
    pkg: p.slug,
    customFeatures: parts.customFeatures,
    notes,
    period: { start: "", end: "" },
    dueDate: "",
    status: "draft",
  };
  if (addon) {
    doc.sections = [...doc.sections, localHostingSection()];
    doc.annex = (doc.annex || []).map((a) => {
      if (a.title === "غير مشمول في الباقة") return { ...a, points: a.points.filter((x) => !/الدومين والاستضافة المحلية/.test(x)) };
      return a;
    });
  }
  const extraIds = (Array.isArray(input.extras) ? input.extras : []).filter((id) => addonSection(id));
  if (extraIds.length) {
    const secs = extraIds.map((id) => addonSection(id));
    doc.sections = [...doc.sections, ...secs];
    doc.intro += ` مع خدمات إضافية: ${secs.map((x) => `${x.title.replace(/^خدمة إضافية: /, "")} (${fmt(x.price)} ريال)`).join("، ")}.`;
    const drop = { "official-email": /البريد/, "local-hosting-sa-domain": /الاستضافة المحلية|النطاق السعودي/, "site-dashboard": /لوحة التحكم|لوحة تحكم/ };
    doc.annex = (doc.annex || []).map((a) => (a.title === "غير مشمول في الباقة" ? { ...a, points: a.points.filter((x) => !extraIds.some((id) => drop[id]?.test(x))) } : a));
  }
  doc.extras = extraIds;
  if (yearly) {
    const total = docTotal(doc);
    doc.payments = [{
      title: annual ? "قيمة السنة (100%)" : "قيمة الباقة السنوية (100%)",
      when: annual ? "مقدّماً عند التعاقد، ثم تتجدد سنوياً مقدّماً، بلا خيار شهري" : "مقدّماً عند التعاقد، ثم تتجدد سنوياً مقدّماً",
      amount: total,
    }];
  } else {
    doc.payments = paymentPlan(doc).map((x) => (baseCat(p) === "store" ? { ...x, when: x.when.replace(/المشروع/g, "المتجر") } : x));
  }
  doc.terms = type === "contract"
    ? (annual ? annualContractTerms(p, client, doc.payments, { addon }) : yearly ? supportContractTerms(p, client) : buildContractTerms(p, client, doc.payments, extraIds))
    : quoteTerms(p, validDays, { addon });
  if (notes) doc.terms.push(`ملاحظات متفق عليها: ${notes}`);
  return doc;
}

function docTotal(d) {
  const sub = (d.sections || []).reduce((n, s) => n + (Number(s.price) || 0) * Math.max(1, Number(s.qty) || 1), 0);
  const disc = d.discountType === "percent" ? Math.round(sub * Math.min(100, d.discount)) / 100 : Math.min(sub, d.discount);
  return Math.round((sub - disc) * (1 + (Number(d.vatRate) || 0) / 100));
}

// عنوان سطر المدة في العرض والعقد والفاتورة: الباقة السنوية مدتها سنة، وليست مدة تسليم
export function durationHeading(doc) {
  const p = packageForDoc(doc?.pkg);
  return p && isYearly(p) ? "مدة الباقة" : "مدة التنفيذ";
}

// ملخص الوثيقة كما سيظهر في المعاينة قبل الإصدار
export function packageDocSummary(doc) {
  const p = packageForDoc(doc?.pkg);
  if (!p) return null;
  const yearly = isYearly(p);
  return {
    title: doc.title,
    category: categoryOf(p).ar,
    price: packageSellPrice(p),
    total: docTotal(doc),
    yearly,
    delivery: yearly ? p.term[0] : p.delivery[0],
    revisions: p.revisions ? p.revisions[0] : p.edits ? p.edits[0] : "",
    response: p.response ? p.response[0] : "",
    payments: doc.payments,
    included: doc.annex.find((a) => a.title === "مشمول في الباقة")?.points || [],
    notIncluded: doc.annex.find((a) => a.title === "غير مشمول في الباقة")?.points || [],
    termsCount: doc.terms.length,
    path: packagePath(p),
  };
}

// تحويل عرض سعر مبني من باقة إلى عقد بنفس البيانات
export function contractFromQuote(q, settings = {}) {
  if (!q?.pkg) return null;
  return buildPackageDoc({
    type: "contract",
    slug: q.pkg,
    client: q.client,
    discount: q.discount,
    discountType: q.discountType,
    notes: q.notes,
    customFeatures: q.customFeatures,
    vatRate: q.vatRate ?? settings.vatRate,
    ref: q.number,
  });
}
