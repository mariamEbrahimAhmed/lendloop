"use client";
// Client: reads/writes localStorage and <html data-theme>; clicks.

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getThemeMode, setThemeMode, subscribeThemeMode, type ThemeMode } from "@/theme/mode";

type ThemeToggleProps = {
  /** Button label per target mode, e.g. { dark: "Switch to dark theme", light: "…" }. */
  labels: Record<ThemeMode, string>;
};

/** Switches between light and dark. Shows a moon in light mode, a sun in dark mode. */
export function ThemeToggle({ labels }: ThemeToggleProps) {
  // The server can't know the mode, so it renders "light"; the client then
  // switches to the real one without a hydration error.
  const mode = useSyncExternalStore(subscribeThemeMode, getThemeMode, () => "light" as const);
  const next: ThemeMode = mode === "dark" ? "light" : "dark";
  const Icon = next === "dark" ? MoonIcon : SunIcon;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={labels[next]}
      title={labels[next]}
      onClick={() => setThemeMode(next)}
    >
      <Icon />
    </Button>
  );
}
