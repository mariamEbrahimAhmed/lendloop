"use client";
// Client: reads the current URL (usePathname) to link to the same page in the other language.

import { useLocale } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { Link, usePathname } from "@/localization/navigation";
import { routing, type Locale } from "@/localization/routing";

type LocaleSwitcherProps = {
  /** The name of each language, written in that language (English, العربية). */
  labels: Record<Locale, string>;
};

/**
 * Links to the same page in the other language(s).
 * Reads the URL, so render it inside <Suspense> (see SiteHeader).
 */
export function LocaleSwitcher({ labels }: LocaleSwitcherProps) {
  const current = useLocale();
  const pathname = usePathname();

  return routing.locales
    .filter((locale) => locale !== current)
    .map((locale) => (
      <Link
        key={locale}
        href={pathname}
        locale={locale}
        lang={locale}
        className={buttonVariants({ variant: "ghost" })}
      >
        {labels[locale]}
      </Link>
    ));
}
