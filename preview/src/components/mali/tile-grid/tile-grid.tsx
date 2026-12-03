import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** 1 → 2 → 3 columns of tiles. */
export function TileGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3", className)}>{children}</div>;
}
