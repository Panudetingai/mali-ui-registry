import { type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

/** One step of a setup page: a numbered rail on the left, the work on the right. */
export function Step({
  n,
  title,
  description,
  done,
  last,
  children,
}: {
  n: number;
  title: ReactNode;
  description?: ReactNode;
  done?: boolean;
  last?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
            done ? "bg-emerald-500 text-white" : "border border-border bg-background text-foreground",
          )}
        >
          {done ? <CheckIcon className="size-3.5" strokeWidth={3} /> : n}
        </span>
        {!last && <span className="mt-2 w-px flex-1 bg-border/80" />}
      </div>
      <div className={cn("flex min-w-0 flex-col gap-3", !last && "pb-9")}>
        <div className="flex min-h-7 flex-col justify-center gap-0.5">
          <h3 className="text-[15px] font-semibold tracking-tight">{title}</h3>
          {description && <p className="text-[13px] leading-relaxed text-muted-foreground">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
