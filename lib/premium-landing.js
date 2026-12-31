// نصوص صفحة /packages/website-premium فقط: توافق صفحة الهبوط مع بحث تصميم مواقع الشركات.
// السعر والمواصفات يبقيان من lib/service-packages.js. لا تُغيَّر باقات أخرى من هنا.

export const PREMIUM_LANDING = {
  ar: {
    title: "شركة تصميم مواقع: تصميم موقع شركة بـ 7,300 ريال | المطور حسن",
    description:
      "شركة تصميم مواقع من الرياض: الباقة المميزة لموقع تعريفي للشركات بـ 7,300 ريال مرة واحدة. تصميم موقع شركة حتى 12 صفحة بالعربي والإنجليزي، مع محتوى احترافي وتسليم بأولوية.",
    h1: "تصميم موقع شركة",
    eyebrow: "الباقة المميزة · الأكثر طلباً للشركات",
    sectionEyebrow: "تصميم مواقع للشركات",
    blocks: [
      {
        h2: "موقع تعريفي للشركات",
        text: "إذا كنت تبحث عن شركة تصميم مواقع، أو شركة تصميم مواقع إلكترونية في الرياض، فهذه الصفحة تعرض الباقة المميزة لتصميم موقع شركة. الموقع التعريفي يعرّف بنشاط الشركة وخدماتها، بالعربية والإنجليزية، بتصميم يطابق هوية الشركة.",
      },
      {
        h2: "تصميم مواقع للشركات من الرياض",
        text: "نقدّم تصميم مواقع للشركات وبرمجة مواقع الشركات، بما في ذلك إنشاء موقع تعريفي وموقع شركة واضح للعملاء. المطور حسن يعمل من الرياض، ويخدم الشركات في الرياض وفي أنحاء المملكة العربية السعودية. من يبحث عن أفضل شركة تصميم مواقع يقارن عادة المواصفات والسعر والدعم: هنا السعر ثابت 7,300 ريال يُدفع مرة واحدة، والمواصفات هي نفسها المكتوبة في عرض السعر والعقد.",
      },
    ],
  },
  en: {
    title: "Website design company: company website design for 7,300 SAR | Hassan Developer",
    description:
      "Website design from Riyadh: the Premium package is an introductory website for companies at 7,300 SAR, paid once. Company website design with up to 12 pages in Arabic and English, professional content and priority delivery.",
    h1: "Company website design",
    eyebrow: "Premium Package · Most chosen by companies",
    sectionEyebrow: "Website design for companies",
    blocks: [
      {
        h2: "An introductory website for companies",
        text: "If you are looking for a website design company, or a website design company in Riyadh, this page is the Premium package for company website design. The introductory website presents the company's activity and services, in Arabic and English, with a design that matches the company brand.",
      },
      {
        h2: "Website design for companies from Riyadh",
        text: "We design websites for companies and build company websites, including creating an introductory website and a clear company site for customers. Hassan Developer works from Riyadh and serves companies in Riyadh and across Saudi Arabia. People searching for the best website design company usually compare the specifications, the price and the support: here the price is fixed at 7,300 SAR, paid once, and the specifications are the same ones written in the quote and the contract.",
      },
    ],
  },
};

export function premiumLanding(lang) {
  return PREMIUM_LANDING[lang === "en" ? "en" : "ar"];
}
