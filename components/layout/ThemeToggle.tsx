"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

/**
 * Which icon shows is decided purely by the `dark` class next-themes puts on
 * <html>, so there's no mounted flag and no hydration mismatch to guard
 * against — the server and client render identical markup either way.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle colour theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "group relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full",
        "border border-border bg-surface text-muted-foreground",
        "transition-all duration-300 hover:border-primary/60 hover:text-foreground",
        className,
      )}
    >
      <span
        aria-hidden
        className="bg-brand-gradient absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-15"
      />
      <Sun className="absolute size-[1.05rem] scale-100 rotate-0 opacity-100 transition-all duration-500 dark:scale-50 dark:rotate-90 dark:opacity-0" />
      <Moon className="absolute size-[1.05rem] scale-50 -rotate-90 opacity-0 transition-all duration-500 dark:scale-100 dark:rotate-0 dark:opacity-100" />
    </button>
  );
}
