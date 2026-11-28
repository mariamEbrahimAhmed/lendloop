import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "@/localization/routing";

// Runs before every page request:
// 1. Clerk: reads the session; pages that aren't public require sign-in.
// 2. next-intl: adds/validates the language prefix (/en, /ar), redirects / to
//    the visitor's language.

const handleI18n = createIntlMiddleware(routing);

const locales = routing.locales.join("|");

// Open to everyone: the home page and the sign-in page, in every language.
// Everything else (the app pages, unknown URLs) asks signed-out visitors to sign in.
const isPublicPage = createRouteMatcher(["/", `/(${locales})`, `/(${locales})/sign-in(.*)`]);

/** The language in the URL, or the default one for URLs without a prefix yet. */
function localeOf(req: NextRequest): string {
  const first = req.nextUrl.pathname.split("/")[1];
  return routing.locales.find((locale) => locale === first) ?? routing.defaultLocale;
}

export default clerkMiddleware(
  async (auth, req) => {
    if (!isPublicPage(req)) {
      await auth.protect(); // signed out → redirect to sign-in, then back here
    }
    return handleI18n(req);
  },
  // The sign-in page in the visitor's language (/ar/sign-in on Arabic pages).
  // It also handles sign-up (combined flow), so both point to it.
  (req) => {
    const signInUrl = `/${localeOf(req)}/sign-in`;
    return { signInUrl, signUpUrl: signInUrl };
  },
);

export const config = {
  // Every path except API routes, Next.js internals and files with an extension.
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
