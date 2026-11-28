"use client";
// Client: reads the current URL (usePathname) to highlight the open page; click handler.

import type { ReactNode } from "react";
import { Link, usePathname } from "@/localization/navigation";

export type NavItem = {
  href: string;
  label: string;
  /** A rendered icon, e.g. <SearchIcon />. */
  icon: ReactNode;
};

type NavMenuProps = {
  items: NavItem[];
  /** Called after a link is clicked (the phone drawer closes itself with it). */
  onNavigate?: () => void;
};

/**
 * The list of app pages; highlights the open page (or its sub-pages).
 * Reads the URL, so on the server render it inside <Suspense>.
 */
export function NavMenu({ items, onNavigate }: NavMenuProps) {
  const pathname = usePathname(); // without the language: /tools, not /ar/tools

  return (
    <ul className="flex flex-col gap-0.5 p-2">
      {items.map(({ href, label, icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={
                "flex h-9 items-center gap-2 rounded-md px-3 text-label [&_svg]:size-4 [&_svg]:shrink-0 " +
                (active
                  ? "bg-primary-subtle font-medium text-primary"
                  : "text-foreground hover:bg-surface-muted")
              }
            >
              {icon}
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
