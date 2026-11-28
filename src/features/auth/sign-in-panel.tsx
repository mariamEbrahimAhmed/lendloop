import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import { getLocale } from "next-intl/server";

/**
 * Clerk's sign-in form, in the combined "sign in or sign up" mode: people with an
 * account sign in, new people continue into creating one in the same form.
 * `path` must match the route (`/[locale]/sign-in`) so Clerk's extra steps
 * (email code, Google callback…) stay on this page.
 */
export async function SignInPanel() {
  const locale = await getLocale();

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      {/* SignIn reads the URL (usePathname), which isn't known when this page is
          prerendered (the route catches Clerk's sub-steps), so it needs a boundary. */}
      <Suspense fallback={<div className="h-96 w-full max-w-sm rounded-xl bg-surface-muted" />}>
        <SignIn withSignUp routing="path" path={`/${locale}/sign-in`} />
      </Suspense>
    </main>
  );
}
