"use client";
// Client: React context (Radix DirectionProvider).

import { Direction } from "radix-ui";
import type { ReactNode } from "react";

// Tells Radix (drawer, future menus…) the text direction, so menus, sliders and
// keyboard arrows behave correctly in Arabic (RTL).
export function DirectionProvider({ dir, children }: { dir: "ltr" | "rtl"; children: ReactNode }) {
  return <Direction.Provider dir={dir}>{children}</Direction.Provider>;
}
