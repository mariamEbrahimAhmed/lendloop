"use client";
// Client: Radix Dialog — open state, focus trap, Escape/outside-click handling.

import type { ReactNode } from "react";
import { cn } from "@/theme/cn";
import { XIcon } from "lucide-react";
import { Dialog, Direction } from "radix-ui";
import { Button } from "@/components/ui/button";

type DrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The button that opens it; focus returns there when the drawer closes. */
  trigger: ReactNode;
  /** Follows the text direction: start = left in English, right in Arabic. */
  side?: "start" | "end";
  /** Read by screen readers (not shown). */
  title: string;
  description: string;
  closeLabel: string;
  className?: string;
  children: ReactNode;
};

/**
 * A panel that slides in over the page from one side, with a dimmed backdrop.
 * Radix's Dialog does the behavior: keeps focus inside, closes on Escape or a click
 * on the backdrop, blocks page scroll, and returns focus to where it was.
 */
export function Drawer({
  open,
  onOpenChange,
  trigger,
  side = "start",
  title,
  description,
  closeLabel,
  className,
  children,
}: DrawerProps) {
  // The slide animation needs a physical side; DirectionProvider (root layout) knows the direction.
  const fromLeft = (side === "start") === (Direction.useDirection() === "ltr");

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          className={cn(
            "fixed inset-y-0 z-50 flex w-72 max-w-[85vw] flex-col bg-surface text-foreground shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out",
            fromLeft
              ? "left-0 border-e data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left"
              : "right-0 border-s data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
            className,
          )}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">{description}</Dialog.Description>
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon-sm" className="absolute end-3 top-3">
              <XIcon />
              <span className="sr-only">{closeLabel}</span>
            </Button>
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
