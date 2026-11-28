"use client";
// Client: the Convex client keeps a live connection in the browser; Clerk's useAuth hook.

import type { ReactNode } from "react";
import { useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";

// One client for the whole app (module level, so it survives re-renders).
const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

/**
 * Convex for Client Components (useQuery, useMutation), signed in as the Clerk user:
 * it sends Clerk's token with every call, so Convex functions see the user via
 * `ctx.auth.getUserIdentity()`. Must be inside ClerkProvider.
 */
export function ConvexProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      {children}
    </ConvexProviderWithClerk>
  );
}
