"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/**
 * Light/dark switch for the header. Which icon shows is decided by CSS from
 * <html data-theme> (the `light:` variant in globals.css), not by React
 * state, so the right icon is there on first paint with no hydration flash.
 * Until the visitor clicks, the theme follows their system setting.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--color-fg-muted)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
    >
      <Sun size={15} aria-hidden="true" className="light:hidden" />
      <Moon size={15} aria-hidden="true" className="hidden light:block" />
    </button>
  );
}
