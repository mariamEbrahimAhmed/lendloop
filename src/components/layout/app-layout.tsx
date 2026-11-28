import { Suspense, type ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowLeftRightIcon, InboxIcon, PackageIcon, SearchIcon } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavMenu, type NavItem } from "@/components/layout/nav-menu";
import { SiteHeader } from "./site-header";

/**
 * Frame of the signed-in pages: navbar on top, the page list in a sidebar on
 * desktop and in a drawer on phones. The page list lives here; with Clerk it will
 * also hide entries the user has no permission for (pages still check on the server).
 */
export async function AppLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("Nav");

  const items: NavItem[] = [
    { href: "/tools", label: t("tools"), icon: <SearchIcon /> },
    { href: "/my-tools", label: t("myTools"), icon: <PackageIcon /> },
    { href: "/requests", label: t("requests"), icon: <InboxIcon /> },
    { href: "/loans", label: t("loans"), icon: <ArrowLeftRightIcon /> },
  ];

  return (
    <>
      <SiteHeader
        start={
          <MobileNav
            items={items}
            labels={{
              open: t("openMenu"),
              close: t("closeMenu"),
              title: t("label"),
              description: t("description"),
            }}
          />
        }
      />
      <div className="flex flex-1">
        <aside
          aria-label={t("label")}
          className="hidden w-60 shrink-0 border-e border-border bg-surface md:block"
        >
          <nav className="sticky top-14">
            {/* NavMenu reads the URL; the boundary keeps the layout prerendered. */}
            <Suspense>
              <NavMenu items={items} />
            </Suspense>
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </>
  );
}
