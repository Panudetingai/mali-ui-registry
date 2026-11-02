import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The black "NEW" tag next to a name; `free` reads green. */
export function TileBadge({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "free" | "muted" }) {
  return (
    <span
      className={cn(
        "inline-flex h-[18px] shrink-0 items-center rounded px-1.5 text-[10px] font-bold tracking-wide uppercase",
        tone === "dark" && "bg-foreground text-background",
        tone === "free" && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
        tone === "muted" && "bg-muted text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}
