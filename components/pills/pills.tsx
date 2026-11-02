import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Rounded filter pills (Collaboration · Development · CRM…). */
export function Pills<T extends string>({
  value,
  onChange,
  options,
  label,
  solid,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: ReactNode; count?: number }[];
  label: string;
  /** Small square chips, the picked one filled dark (App Connections). */
  solid?: boolean;
}) {
  return (
    <div role="tablist" aria-label={label} className="scroll-hidden -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
      {options.map((opt) => {
        const on = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 border transition-colors",
              solid ? "h-7 rounded-md px-2.5 text-xs" : "h-8 rounded-full px-3.5 text-[13px]",
              on
                ? solid
                  ? "border-transparent bg-foreground font-medium text-background"
                  : "border-transparent bg-muted font-medium text-foreground"
                : "border-border/80 text-muted-foreground hover:border-border hover:text-foreground",
            )}
          >
            {opt.label}
            {opt.count !== undefined && (
              <span className={cn("text-[11px] tabular-nums", on ? (solid ? "text-background/70" : "text-muted-foreground") : "text-muted-foreground/70")}>
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
