import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "./lib/i18n/config";
import legacySlugMap from "./lib/legacy-slug-map.json";

function getLocale(request: NextRequest): string {
  const acceptLang = request.headers.get("accept-language") ?? "";
  // 简化的 IP→locale 映射：浏览器 Accept-Language
  // 实际生产应接 MaxMind / Cloudflare IP 库
  if (acceptLang.includes("zh")) return "cn";
  if (acceptLang.includes("de")) return "de";
  if (acceptLang.includes("fr")) return "fr";
  if (acceptLang.includes("ja")) return "jp";
  if (acceptLang.includes("ko")) return "kr";
  return defaultLocale;
}

/**
 * 解析 pathname: /{locale}/products/{slug}
 * 返回 { locale, slug } 或 null
 */
function matchProductDetail(pathname: string): { locale: string; slug: string } | null {
  // 去掉开头/结尾的斜杠
  const m = pathname.match(/^\/([a-z]{2})\/products\/([\w-]+)\/?$/);
  if (!m) return null;
  const [, locale, slug] = m;
  if (!locales.includes(locale as any)) return null;
  return { locale, slug };
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 跳过静态资源 / api / sitemap / robots / 带文件后缀的 public 资源
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.startsWith("/google") ||
    // 带文件后缀的（图片/css/js 等）
    /\.(webp|png|jpg|jpeg|gif|svg|ico|css|js|woff|woff2|ttf|map|json|txt|xml|pdf|zip)$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  // 1) 产品详情老 slug → 新 code 308 (SEO 保护老 URL)
  // 映射表: lib/legacy-slug-map.json (591 条, ~15KB)
  const productMatch = matchProductDetail(pathname);
  if (productMatch) {
    const newCode = (legacySlugMap as any).mapping?.[productMatch.slug];
    if (newCode && newCode !== productMatch.slug) {
      const url = request.nextUrl.clone();
      url.pathname = `/${productMatch.locale}/products/${newCode}`;
      return NextResponse.redirect(url, 308);
    }
  }

  // 2) 已有 locale 前缀 → 放行
  const hasLocale = locales.some(
    (loc) => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)
  );
  if (hasLocale) return NextResponse.next();

  // 3) 根路径 → 重定向到 Accept-Language 对应的 locale
  const locale = getLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // 匹配所有路径（排除 api/静态/特殊文件 + public 资源）
  matcher: ["/((?!_next|api|favicon.ico|robots.txt|sitemap.xml|google|images|fonts|static).*)"],
};
