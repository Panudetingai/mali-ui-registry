import { type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { ChevronLeftIcon } from "lucide-react";

/** A page's title row; `icon` for a sub-page about one thing (a provider). */
export function PageHeader({
  title,
  description,
  actions,
  icon,
  media,
  back,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
  /** Shown as is in the icon's place (an icon picker brings its own frame). */
  media?: ReactNode;
  /** A sub-page: where Back goes. */
  back?: { label: string; onClick: () => void };
}) {
  return (
    <header className="flex flex-col gap-4">
      {back && (
        <button
          type="button"
          onClick={back.onClick}
          className="-ml-1 inline-flex w-fit items-center gap-0.5 rounded-md px-1 py-0.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeftIcon className="size-4" />
          {back.label}
        </button>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          {media}
          {icon && (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-card shadow-xs [&_img]:size-7 [&_svg]:size-7">
              {icon}
            </span>
          )}
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="flex flex-wrap items-center gap-2 text-xl font-semibold tracking-tight">{title}</h2>
            {description && <div className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</div>}
          </div>
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
