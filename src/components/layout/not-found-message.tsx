import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/localization/navigation";
import { StatusMessage } from "./status-message";

/** The 404 page content; used by the `not-found.tsx` files. */
export async function NotFoundMessage() {
  const t = await getTranslations("NotFound");

  return (
    <StatusMessage
      code="404"
      title={t("title")}
      description={t("description")}
      action={
        <Button asChild>
          <Link href="/">{t("backHome")}</Link>
        </Button>
      }
    />
  );
}
