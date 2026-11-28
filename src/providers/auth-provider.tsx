import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { arSA, enUS } from "@clerk/localizations";
import { getLocale } from "next-intl/server";
import type { Locale } from "@/localization/routing";
import { ConvexProvider } from "./convex-provider";

// Clerk's own UI text (sign-in form, user menu) in each of our languages.
const CLERK_TEXT = { en: enUS, ar: arSA } satisfies Record<Locale, unknown>;

/**
 * Who the user is: Clerk (sign-in, session, user menu) and, inside it, Convex
 * authenticated as that user. Goes inside <body> (Clerk requires it).
 * The sign-in URL carries the language, so Clerk sends people to /ar/sign-in on Arabic pages.
 */
export async function AuthProvider({ children }: { children: ReactNode }) {
  const locale = await getLocale();

  return (
    <ClerkProvider
      localization={CLERK_TEXT[locale]}
      signInUrl={`/${locale}/sign-in`}
      // The sign-in page also handles sign-up (combined flow).
      signUpUrl={`/${locale}/sign-in`}
      // After sign-in/up with no page to return to: the app's main page.
      signInFallbackRedirectUrl={`/${locale}/tools`}
      signUpFallbackRedirectUrl={`/${locale}/tools`}
      afterSignOutUrl={`/${locale}`}
    >
      <ConvexProvider>{children}</ConvexProvider>
    </ClerkProvider>
  );
}
