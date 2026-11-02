import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The small square button in a tile's corner ("+", a check, a chevron). */
export function TileButton({
  label,
  onClick,
  children,
  active,
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
  /** Done: filled instead of outlined. */
  active?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "flex size-7 items-center justify-center rounded-md border shadow-xs transition-colors [&_svg]:size-3.5",
        active
          ? "border-transparent bg-foreground text-background"
          : "border-border bg-background text-foreground hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
