import { notFound } from "next/navigation";

// Any URL no other route matches (e.g. /en/nope) lands here and shows not-found.tsx,
// inside our layout and language, instead of Next's plain default 404.
export default function CatchAll() {
  notFound();
}
