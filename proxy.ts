import { createServerClient } from "@supabase/ssr";
import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

/**
 * Two jobs (Next 16 calls middleware "proxy"):
 * - /admin: refresh the Supabase session cookie and send signed-out visitors to the login page.
 *   (The admin check itself happens on the page, against the database.)
 * - Everything else: next-intl language routing. Paths without /en or /fa (old links such as
 *   /shop) redirect to the visitor's language: their saved choice, else browser language, else English.
 */
const intl = createIntlMiddleware(routing);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return adminSession(request);
  return intl(request);
}

async function adminSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  const onLogin = request.nextUrl.pathname === "/admin/login";
  if (!data.user && !onLogin) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return response;
}

// Pages only: skip API routes, Next internals and files with an extension (images, sitemap.xml, robots.txt).
export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
