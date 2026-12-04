/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async rewrites() {
    const up = String(process.env.GO_UPSTREAM_URL || "").replace(/\/$/, "");
    if (!up) return [];
    return [
      { source: "/go", destination: `${up}/go` },
      { source: "/go/:path*", destination: `${up}/go/:path*` },
    ];
  },
  // تحويل الدومين القديم somecare.shop إلى الرابط المعتمد (301).
  // لا يعمل إلا بعد إضافة REDIRECT_OLD_DOMAIN=1 في Vercel، وذلك بعد التأكد أن الدومين الجديد يفتح فعلاً.
  async redirects() {
    if (process.env.REDIRECT_OLD_DOMAIN !== "1") return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?somecare\\.shop" }],
        destination: "https://www.hassandev.sa/:path*",
        permanent: true,
      },
    ];
  },
};
