import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/localization/navigation";

/** The public landing page: what LendLoop is, and a way in. */
export async function Landing() {
  const t = await getTranslations("Home");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-display font-bold">{t("title")}</h1>
      <p className="max-w-md text-body text-foreground-muted">{t("subtitle")}</p>
      <Button asChild size="lg">
        <Link href="/tools">{t("browseTools")}</Link>
      </Button>
    </main>
  );
}
