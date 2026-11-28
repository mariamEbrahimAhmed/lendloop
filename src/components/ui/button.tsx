import type { ComponentProps } from "react";
import { cn } from "@/theme/cn";
import { Slot } from "radix-ui";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

type ButtonStyle = { variant?: ButtonVariant; size?: ButtonSize; className?: string };

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "border border-border bg-surface text-foreground hover:bg-surface-muted",
  ghost: "text-foreground hover:bg-surface-muted",
  danger: "bg-danger text-background hover:opacity-90",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-label",
  md: "h-9 px-4 text-label",
  lg: "h-11 px-6 text-body",
  icon: "size-9",
  "icon-sm": "size-8",
};

/** The class list of a button; for elements that should look like one (e.g. a <Link>). */
export function buttonVariants({ variant = "primary", size = "md", className }: ButtonStyle = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

/**
 * A button. `type` defaults to "button" so it never submits a form by accident.
 * `asChild` puts the button styles on the child instead, e.g. a link:
 * `<Button asChild><Link href="/tools">…</Link></Button>`.
 */
export function Button({
  variant,
  size,
  className,
  asChild = false,
  type = "button",
  ...props
}: ButtonStyle & ComponentProps<"button"> & { asChild?: boolean }) {
  const classes = buttonVariants({ variant, size, className });
  return asChild ? (
    <Slot.Root className={classes} {...props} />
  ) : (
    <button type={type} className={classes} {...props} />
  );
}
