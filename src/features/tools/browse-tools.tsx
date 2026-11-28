import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";

/** The tool catalog: tools neighbors are lending. Placeholder until the feature is built. */
export async function BrowseTools() {
  const t = await getTranslations("Pages.tools");
  return <PageHeader title={t("title")} description={t("description")} />;
}
