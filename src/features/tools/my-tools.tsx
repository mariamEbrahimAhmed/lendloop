import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";

/** The tools the user lends out. Placeholder until the feature is built. */
export async function MyTools() {
  const t = await getTranslations("Pages.myTools");
  return <PageHeader title={t("title")} description={t("description")} />;
}
