import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { Direction } from "radix-ui";
import type { ReactNode } from "react";
import { getDirection } from "@/localization/routing";

// Everything that follows from the language, for Client Components:
// - translations (useTranslations, useLocale); the locale and messages come from
//   src/localization/request.ts automatically. Server Components don't need this:
//   they call getTranslations() directly.
// - text direction for Radix (drawer, menus…): RTL in Arabic, LTR in English.
export async function LocalizationProvider({ children }: { children: ReactNode }) {
  const locale = await getLocale();

  return (
    <NextIntlClientProvider>
      <Direction.Provider dir={getDirection(locale)}>{children}</Direction.Provider>
    </NextIntlClientProvider>
  );
}
