import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { i18n, type Locale } from "./i18n-config";

// ---- Helpers ----
function isSupported(l: string | undefined): l is Locale {
  return !!l && i18n.locales.includes(l as Locale);
}

function getLocaleFromCookie(req: NextRequest): string | undefined {
  const c = req.cookies.get("NEXT_LOCALE")?.value?.toLowerCase();
  console.log("[Cookie] NEXT_LOCALE:", c);
  return isSupported(c) ? c : undefined;
}

function setLocaleCookie(res: NextResponse, locale: Locale) {
  console.log("[Cookie] set NEXT_LOCALE:", locale);
  res.cookies.set("NEXT_LOCALE", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 tahun
    sameSite: "lax",
  });
}

function pickFromAcceptLanguage(req: NextRequest): string | undefined {
  const accept = req.headers.get("accept-language") ?? "";
  console.log("[Accept-Language raw]:", accept);
  const primary = accept.split(",")[0]?.split(";")[0]?.trim();
  console.log("[Accept-Language primary]:", primary);
  const normalized = primary?.split("-")[0]?.toLowerCase();
  console.log("[Accept-Language normalized]:", normalized);
  return isSupported(normalized) ? normalized : undefined;
}

function getLocale(req: NextRequest): Locale {
  const pathname = req.nextUrl.pathname;

  // 1) Prefix path
  const m = pathname.match(/^\/([a-z]{2})(?:\/|$)/);
  console.log("[getLocale] matched prefix:", m?.[1]);
  if (m && isSupported(m[1]?.toLowerCase())) {
    console.log("[getLocale] use prefix:", m[1].toLowerCase());
    return m[1].toLowerCase() as Locale;
  }

  // 2) Query override: ?lang=xx
  const q = req.nextUrl.searchParams.get("lang")?.toLowerCase();
  console.log("[getLocale] query param lang:", q);
  if (isSupported(q)) {
    console.log("[getLocale] use query:", q);
    return q as Locale;
  }

  // 3) Cookie NEXT_LOCALE
  const fromCookie = getLocaleFromCookie(req);
  if (fromCookie) {
    console.log("[getLocale] use cookie:", fromCookie);
    return fromCookie as Locale;
  }

  // 4) Accept-Language
  const fromHeader = pickFromAcceptLanguage(req);
  if (fromHeader) {
    console.log("[getLocale] use Accept-Language:", fromHeader);
    return fromHeader as Locale;
  }

  // 5) Default
  console.log("[getLocale] fallback default:", i18n.defaultLocale);
  return i18n.defaultLocale as Locale;
}

// Path yang tidak perlu dilalui middleware locale
const isBypassedPath = (path: string) => {
  const regex =
    /(firebase-messaging-sw)|(api)|(robots)|(sitemap)|(google)|(admin)|(admin-login)|(brand-identity)|(documentation)|(otp-user)|(payment)|(reset-password)|(verify-user)|^\/_next\/|^\/favicon\.ico|^\/images\//;
  return regex.test(path);
};

// Prefix yang WAJIB pakai locale
const LOCALE_REQUIRED_PREFIXES = [
  "/",
  "/contact",
  "/auth",
  "/ai-tools",
  "/technologies",
  "/services",
  "/pricing",
  "/demo-store",
  "/gate",
  "/hub",
  "/suite",
  "/tech",
  "/about",
];

function mustHaveLocale(pathname: string): boolean {
  if (pathname === "/") return true;
  const result = LOCALE_REQUIRED_PREFIXES.some(
    (p) => p !== "/" && (pathname === p || pathname.startsWith(`${p}/`)),
  );
  console.log("[mustHaveLocale]", pathname, "→", result);
  return result;
}

// ---- Middleware ----
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  console.log("==== Middleware run ====");
  console.log("pathname:", pathname);

  if (isBypassedPath(pathname)) {
    console.log("[Bypass]", pathname);
    return NextResponse.next();
  }

  const hasLocalePrefix = /^\/([a-z]{2})(?:\/|$)/.test(pathname);
  console.log("hasLocalePrefix:", hasLocalePrefix);

  if (mustHaveLocale(pathname) && !hasLocalePrefix) {
    const locale = getLocale(req);
    console.log("Redirecting with locale:", locale);

    const nextUrl = new URL(req.url);
    const cleanPath = pathname === "/" ? "" : pathname.replace(/^\/+/, "");
    nextUrl.pathname = `/${locale}/${cleanPath}`
      .replace(/\/+$/g, "")
      .replace(/\/{2,}/g, "/");

    console.log("Redirect to:", nextUrl.toString());

    const res = NextResponse.redirect(nextUrl);
    setLocaleCookie(res, locale); // <--- SET COOKIE disini
    return res;
  }

  console.log("[Next] continue without redirect");
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/contact",
    "/auth",
    "/demo-store",
    "/services/:path*",
    "/pricing/:path*",
    "/technologies/:path*",
    "/gate/:path*",
    "/hub/:path*",
    "/suite/:path*",
    "/tech/:path*",
    "/about",
    "/((?!api|_next/static|_next/image|favicon.ico|images|admin|admin-login|brand-identity|documentation|otp-user|payment|reset-password|verify-user).*)",
  ],
};
