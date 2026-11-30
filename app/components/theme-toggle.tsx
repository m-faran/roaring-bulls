"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const subscribe = () => () => {};

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={
        showLabel
          ? "ink-border-thin ink-press inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-paper-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink"
          : "inline-flex size-9 cursor-pointer items-center justify-center text-ink transition-transform hover:scale-110"
      }
      aria-label="Toggle theme"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-[18px] w-[18px]" strokeWidth={2.25} />
        ) : (
          <Moon className="h-[18px] w-[18px]" strokeWidth={2.25} />
        )
      ) : (
        <span className="size-[18px]" />
      )}
      {showLabel && mounted && (
        <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
      )}
    </button>
  );
}
