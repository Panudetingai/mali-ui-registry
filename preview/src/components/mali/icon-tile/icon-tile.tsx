import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

export function IconTile({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted/50 text-foreground [&_svg]:size-[1.125rem]",
        className,
      )}
    >
      {children}
    </span>
  );
}
