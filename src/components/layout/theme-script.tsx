"use client";
// Client: must render differently in the browser (see below) so React doesn't warn.

import { themeScript } from "@/theme/mode";

/**
 * Applies the saved light/dark choice before the first paint (no flash). Put it in <head>.
 *
 * The browser runs it once while reading the server's HTML (type text/javascript).
 * When React renders it again in the browser, it becomes inert text (text/plain):
 * React warns about executable <script> tags it renders, and it would never run
 * them anyway. The type differs between server and browser on purpose, hence
 * suppressHydrationWarning. (Pattern from Next's "preventing flash" guide.)
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
