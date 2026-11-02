import { type ReactNode } from "react";

/** "COLLABORATION": a small uppercase label over a group of tiles or rows. */
export function SectionLabel({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex min-h-7 items-center justify-between gap-3">
      <h3 className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">{children}</h3>
      {action && <div className="flex shrink-0 items-center gap-1.5">{action}</div>}
    </div>
  );
}
