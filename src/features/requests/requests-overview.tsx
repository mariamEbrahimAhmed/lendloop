import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";

/** Borrow requests the user sent and received. Placeholder until the feature is built. */
export async function RequestsOverview() {
  const t = await getTranslations("Pages.requests");
  return <PageHeader title={t("title")} description={t("description")} />;
}
