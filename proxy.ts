import { NextResponse, type NextRequest } from "next/server";

import { DEFAULT_LOCALE, localeOf } from "@/lib/i18n/config";

/**
 * Language routing. Pages live under `app/[lang]`, but English keeps its root URLs:
 * "/privacy" is served from "/en/privacy", and "/en/privacy" redirects to "/privacy" so each page
 * has one English URL. Other languages ("/ar/...") pass straight through.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (localeOf(pathname) !== DEFAULT_LOCALE) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

/**
 * Every path except Next internals, the public folders and the root metadata files, matched by
 * their exact names (`$`), so the `[lang]` segment only ever sees a real language.
 */
export const config = {
  matcher: [
    "/((?!_next/|images/|flags/|(?:favicon\\.ico|sitemap\\.xml|robots\\.txt|llms\\.txt|manifest\\.webmanifest|icon\\.png|apple-icon\\.png|opengraph-image)$).*)",
  ],
};
