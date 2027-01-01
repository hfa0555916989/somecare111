// نصوص صفحة /packages/website-premium فقط: توافق صفحة الهبوط مع بحث تصميم مواقع الشركات.
// السعر والمواصفات يبقيان من lib/service-packages.js. لا تُغيَّر باقات أخرى من هنا.

export const PREMIUM_LANDING = {
  ar: {
    title: "شركة تصميم مواقع: تصميم موقع شركة بـ 320 ريال | المطور حسن",
    description:
      "شركة تصميم مواقع من الرياض: باقة الانطلاقة بـ 320 ريال مرة واحدة. موقع بتصميم جذاب بالعربي والإنجليزي حتى 3 صفحات، مع لوحة تحكم وSEO وإيميل رسمي.",
    h1: "تصميم موقع شركة",
    eyebrow: "باقة الانطلاقة · 320 ريال",
    sectionEyebrow: "تصميم مواقع للشركات",
    blocks: [
      {
        h2: "موقع تعريفي للشركات",
        text: "إذا كنت تبحث عن شركة تصميم مواقع، أو شركة تصميم مواقع إلكترونية في الرياض، فهذه الصفحة تعرض باقة الانطلاقة. الموقع يعرّف بنشاط الشركة وخدماتها، بالعربية والإنجليزية، بتصميم يطابق هوية الشركة.",
      },
      {
        h2: "تصميم مواقع للشركات من الرياض",
        text: "نقدّم تصميم مواقع للشركات وبرمجة مواقع الشركات، وموقع شركة واضح للعملاء. المطور حسن يعمل من الرياض، ويخدم الشركات في الرياض وفي أنحاء المملكة العربية السعودية. من يبحث عن أفضل شركة تصميم مواقع يقارن عادة المواصفات والسعر والدعم: هنا السعر ثابت 320 ريال يُدفع مرة واحدة، والمواصفات هي نفسها المكتوبة في عرض السعر والعقد.",
      },
    ],
  },
  en: {
    title: "Website design company: company website design for 320 SAR | Hassan Developer",
    description:
      "Website design from Riyadh: the Launch package is 320 SAR, paid once. An attractive company website in Arabic and English, up to 3 pages, with a dashboard, SEO, and an official email.",
    h1: "Company website design",
    eyebrow: "Launch package · 320 SAR",
    sectionEyebrow: "Website design for companies",
    blocks: [
      {
        h2: "An introductory website for companies",
        text: "If you are looking for a website design company, or a website design company in Riyadh, this page is the Launch package for company website design. The website presents the company's activity and services, in Arabic and English, with a design that matches the company brand.",
      },
      {
        h2: "Website design for companies from Riyadh",
        text: "We design websites for companies and build company websites that are clear for customers. Hassan Developer works from Riyadh and serves companies in Riyadh and across Saudi Arabia. People searching for the best website design company usually compare the specifications, the price and the support: here the price is fixed at 320 SAR, paid once, and the specifications are the same ones written in the quote and the contract.",
      },
    ],
  },
};

export function premiumLanding(lang) {
  return PREMIUM_LANDING[lang === "en" ? "en" : "ar"];
}
