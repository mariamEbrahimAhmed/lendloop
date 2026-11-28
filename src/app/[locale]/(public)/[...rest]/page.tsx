import { notFound } from "next/navigation";

// Any URL no other route matches (e.g. /en/nope) lands here and shows not-found.tsx,
// inside our layout and language, instead of Next's plain default 404.
// This route only ever 404s, so skip Next's dev check that navigating here is
// instant: it can't render the page (notFound() stops it) and would log an error.
export const instant = false;

export default function CatchAll() {
  notFound();
}
