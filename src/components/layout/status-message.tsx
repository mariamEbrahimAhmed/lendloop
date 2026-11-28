import type { ReactNode } from "react";

type StatusMessageProps = {
  /** Small line above the title, e.g. "404". */
  code?: string;
  title: string;
  description: string;
  /** A button or link, e.g. "Back to home" or "Try again". */
  action?: ReactNode;
};

/** Centered full-area message for not-found and error pages. */
export function StatusMessage({ code, title, description, action }: StatusMessageProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
      {code && <p className="text-label font-semibold text-primary">{code}</p>}
      <h1 className="text-title font-bold">{title}</h1>
      <p className="max-w-md text-body text-foreground-muted">{description}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
