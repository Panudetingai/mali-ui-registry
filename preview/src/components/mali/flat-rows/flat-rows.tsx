import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Rows without a box: hairlines between, label left, control right. */
export function FlatRows({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col divide-y divide-border/60 border-y border-border/60", className)}>
      {children}
    </div>
  );
}
