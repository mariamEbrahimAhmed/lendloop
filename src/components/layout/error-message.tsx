"use client";
// Client: Next requires error pages to be client components (React error boundary); clicks.

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { StatusMessage } from "./status-message";

type ErrorMessageProps = {
  /** What was thrown. From server code it carries only a `digest` (id in server logs). */
  error: unknown;
  /** Re-renders the failed part of the page. */
  retry: () => void;
};

/** The "something went wrong" page content; used by the `error.tsx` files. */
export function ErrorMessage({ error, retry }: ErrorMessageProps) {
  const t = useTranslations("ErrorPage");

  useEffect(() => {
    console.error(error); // replace with an error-reporting service later
  }, [error]);

  return (
    <StatusMessage
      title={t("title")}
      description={t("description")}
      action={<Button onClick={retry}>{t("retry")}</Button>}
    />
  );
}
