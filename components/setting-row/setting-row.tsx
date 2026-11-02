import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** One setting: what it is (and why) on the left, its control on the right. */
export function SettingRow({
  icon,
  label,
  description,
  control,
  children,
  htmlFor,
  className,
}: {
  icon?: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  control?: ReactNode;
  /** Extra content under the row, full width. */
  children?: ReactNode;
  htmlFor?: string;
  className?: string;
}) {
  const Label = htmlFor ? "label" : "div";
  return (
    <div className={cn("flex flex-col gap-3 py-3.5", className)}>
      <div className="flex min-h-8 flex-col gap-3 sm:flex-row sm:items-center">
        <Label htmlFor={htmlFor} className="flex min-w-0 flex-1 items-start gap-3">
          {icon && (
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted/70 text-foreground/70 [&_svg]:size-4">
              {icon}
            </span>
          )}
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">{label}</span>
            {description && <span className="text-[13px] leading-relaxed text-muted-foreground">{description}</span>}
          </span>
        </Label>
        {control && <div className="flex shrink-0 items-center gap-2 sm:justify-end">{control}</div>}
      </div>
      {children}
    </div>
  );
}
