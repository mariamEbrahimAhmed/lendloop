import { Suspense, type ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { AccountMenu } from "@/components/layout/account-menu";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { Navbar } from "@/components/layout/navbar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Link } from "@/localization/navigation";

type SiteHeaderProps = {
  /** Before the brand; the app layout passes the phone menu button here. */
  start?: ReactNode;
};

/** The navbar of every page: brand, theme and language switches, sign-in / user menu. */
export async function SiteHeader({ start }: SiteHeaderProps) {
  const t = await getTranslations("Header");

  return (
    <Navbar
      start={start}
      brand={
        <Link href="/" className="text-subheading font-bold text-primary">
          {t("appName")}
        </Link>
      }
      end={
        <>
          <ThemeToggle labels={{ light: t("theme.light"), dark: t("theme.dark") }} />
          <Suspense>
            <LocaleSwitcher labels={{ en: t("languages.en"), ar: t("languages.ar") }} />
          </Suspense>
          {/* Reads the session: streams in after the static page. */}
          <Suspense>
            <AccountMenu signInLabel={t("signIn")} />
          </Suspense>
        </>
      }
    />
  );
}
