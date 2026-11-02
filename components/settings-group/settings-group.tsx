import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A titled section of a settings page. On a wide window its title and
 * description sit in a column on the left and the rows on the right, with a
 * hairline between sections — no boxes. `wide` puts the title on top and
 * gives the content the full width (lists of tiles).
 */
export function SettingsGroup({
  title,
  description,
  actions,
  footer,
  children,
  className,
  wide,
  danger,
  id,
}: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  /** Small print under the rows. */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  wide?: boolean;
  /** Destructive settings: the title reads red. */
  danger?: boolean;
  id?: string;
}) {
  const head = (title || description || actions) && (
    <div className={cn("flex min-w-0 flex-col gap-1.5", !wide && "xl:pt-3.5")}>
      <div className="flex items-start justify-between gap-3">
        {title && (
          <h3 className={cn("text-[15px] font-semibold tracking-tight", danger && "text-red-600 dark:text-red-400")}>{title}</h3>
        )}
        {actions && <div className={cn("flex shrink-0 items-center gap-1.5", !wide && "xl:hidden")}>{actions}</div>}
      </div>
      {description && <div className="max-w-2xl text-[13px] leading-relaxed text-muted-foreground">{description}</div>}
      {actions && !wide && <div className="hidden items-center gap-1.5 pt-1.5 xl:flex">{actions}</div>}
    </div>
  );
  return (
    <section
      id={id}
      className={cn(
        "grid scroll-mt-24 gap-x-12 gap-y-3 border-t border-border/60 py-7",
        !wide && "xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]",
        className,
      )}
    >
      {head || <span className="hidden xl:block" />}
      <div className="flex min-w-0 flex-col">
        {wide ? children : <div className="flex flex-col divide-y divide-border/60">{children}</div>}
        {footer && <p className="pt-3 text-xs leading-relaxed text-muted-foreground">{footer}</p>}
      </div>
    </section>
  );
}
