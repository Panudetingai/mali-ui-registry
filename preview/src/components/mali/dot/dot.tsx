import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A status dot and its words, for a tile's bottom line. */
export function Dot({ tone, children }: { tone: "success" | "warning" | "neutral"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex min-w-0 items-center gap-1.5 truncate",
        tone === "success" && "text-emerald-700 dark:text-emerald-400",
        tone === "warning" && "text-amber-700 dark:text-amber-400",
      )}
    >
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          tone === "success" ? "bg-emerald-500" : tone === "warning" ? "bg-amber-500" : "bg-muted-foreground/40",
        )}
      />
      <span className="truncate">{children}</span>
    </span>
  );
}
