import { NextResponse } from "next/server";

// مسار لوحة التحكم السري. لتغييره لاحقاً غيّر هذا السطر فقط.
const ADMIN_PATH = "/admin552255";

export function proxy(req) {
  const { pathname } = req.nextUrl;

  // النسخة الإنجليزية: تخبر layout بلغة الصفحة حتى يضبط lang و dir
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const headers = new Headers(req.headers);
    headers.set("x-site-lang", "en");
    return NextResponse.next({ request: { headers } });
  }

  // المسار الجديد يفتح لوحة التحكم، ومنع محركات البحث من فهرستها
  if (pathname === ADMIN_PATH || pathname === ADMIN_PATH + "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    const res = NextResponse.rewrite(url);
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
    return res;
  }

  // المسار القديم /admin يعطي صفحة 404
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const url = req.nextUrl.clone();
    url.pathname = "/not-found-page";
    return NextResponse.rewrite(url);
  }

  // صفحة العرض الإعلانية: نمرّر علامة حتى لا ترث عبارات التخصص من تخطيط الموقع
  if (pathname === "/offer" || pathname.startsWith("/offer/")) {
    const headers = new Headers(req.headers);
    headers.set("x-offer-page", "1");
    return NextResponse.next({ request: { headers } });
  }

  if (pathname === "/go" || pathname.startsWith("/go/")) {
    const headers = new Headers(req.headers);
    const forwarded = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim()
      || req.headers.get("x-real-ip")
      || req.headers.get("x-vercel-forwarded-for")
      || "";
    if (forwarded) headers.set("x-go-client-ip", forwarded);
    const res = NextResponse.next({ request: { headers } });
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/admin552255", "/admin552255/:path*", "/en", "/en/:path*", "/go", "/go/:path*", "/offer", "/offer/:path*"],
};
