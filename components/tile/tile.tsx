import { type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { LoaderIcon } from "lucide-react";

/**
 * The Integrations tile: logo top-left, a small action top-right, the name
 * and two lines of description, and a quiet status line at the bottom.
 */
export function Tile({
  icon,
  title,
  badge,
  description,
  meta,
  action,
  onOpen,
  openLabel,
  selected,
  radio,
  busy,
  className,
}: {
  icon: ReactNode;
  title: ReactNode;
  badge?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  action?: ReactNode;
  onOpen?: () => void;
  openLabel?: string;
  /** Picked (a voice engine): outlined in the accent. */
  selected?: boolean;
  /** The tile is one choice of several. */
  radio?: boolean;
  /** Resolving or fetching after the tile was opened. */
  busy?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground transition-[border-color,box-shadow]",
        selected
          ? "border-primary ring-2 ring-primary/30"
          : "border-border/70",
        onOpen && !selected && !busy && "hover:border-foreground/25 hover:shadow-[0_6px_16px_-8px_rgb(0_0_0/0.18)]",
        busy && "opacity-80",
        className,
      )}
    >
      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          disabled={busy}
          aria-busy={busy}
          role={radio ? "radio" : undefined}
          aria-checked={radio ? !!selected : undefined}
          aria-label={openLabel ?? (typeof title === "string" ? title : undefined)}
          className="absolute inset-0 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-wait"
        />
      )}
      <div className="pointer-events-none flex items-start justify-between gap-2">
        <span className="tile-icon-slot flex min-h-11 shrink-0 items-center justify-start overflow-visible [&_.brand-logo-img]:max-h-none [&_.brand-logo-img]:max-w-none [&_svg]:size-9">
          {busy ? <LoaderIcon className="size-9 animate-spin text-muted-foreground" /> : icon}
        </span>
        {action && <div className="pointer-events-auto relative z-10 flex items-center gap-1.5">{action}</div>}
      </div>
      <div className="pointer-events-none flex min-w-0 flex-col gap-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <h3 className="truncate text-[14px] font-semibold tracking-tight">{title}</h3>
          {badge}
        </div>
        {description && <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {meta && (
        <div className="pointer-events-none mt-auto flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">{meta}</div>
      )}
    </div>
  );
}
