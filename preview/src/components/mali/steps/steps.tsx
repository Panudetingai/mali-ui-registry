import { type ReactNode } from "react";

/** Numbered "how it works" steps, so a page says what to do first. */
export function Steps({ steps }: { steps: { title: ReactNode; description: ReactNode }[] }) {
  return (
    <ol className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold">
            {i + 1}
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-medium">{step.title}</span>
            <span className="text-xs leading-relaxed text-muted-foreground">{step.description}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
