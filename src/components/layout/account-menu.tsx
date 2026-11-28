import { Show, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Link } from "@/localization/navigation";

/**
 * Navbar end: a "Sign in" button for visitors, Clerk's user menu (profile, sign
 * out) for signed-in users. `Show` reads the session on the server, so render
 * this inside <Suspense> (see SiteHeader). It only hides UI; pages and Convex
 * functions do the real access checks.
 */
export function AccountMenu({ signInLabel }: { signInLabel: string }) {
  return (
    <>
      <Show when="signed-out">
        <Button asChild size="sm">
          <Link href="/sign-in">{signInLabel}</Link>
        </Button>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </>
  );
}
