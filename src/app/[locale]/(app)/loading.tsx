import { getTranslations } from "next-intl/server";

// Shown in the content area (navbar and sidebar stay) while a page in this group loads.
export default async function Loading() {
  const t = await getTranslations("Loading");

  return (
    <div role="status" className="flex flex-col gap-3">
      <span className="sr-only">{t("label")}</span>
      <div className="h-9 w-56 animate-pulse rounded-md bg-surface-muted" />
      <div className="h-5 w-80 max-w-full animate-pulse rounded-md bg-surface-muted" />
    </div>
  );
}
