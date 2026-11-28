import type { ReactNode } from "react";

type NavbarProps = {
  /** Before the brand, e.g. the mobile menu button. */
  start?: ReactNode;
  /** The logo / app name. */
  brand: ReactNode;
  /** Pushed to the end: language switcher, sign-in, user menu… */
  end?: ReactNode;
};

/** The top bar shared by every page. Sticky; uses logical sides so it mirrors in RTL. */
export function Navbar({ start, brand, end }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface px-4">
      {start}
      {brand}
      <div className="ms-auto flex items-center gap-2">{end}</div>
    </header>
  );
}
