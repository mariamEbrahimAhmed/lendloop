import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";

/** Tools currently borrowed and lent. Placeholder until the feature is built. */
export async function LoansOverview() {
  const t = await getTranslations("Pages.loans");
  return <PageHeader title={t("title")} description={t("description")} />;
}
