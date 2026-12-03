import { type ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  optional,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string | null;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[13px] font-semibold tracking-tight text-foreground">
        {label}
        {optional && <span className="ml-1.5 text-[12px] font-normal text-muted-foreground">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p className="text-[12px] leading-relaxed text-red-600 dark:text-red-400">{error}</p>
      ) : (
        hint && <p className="text-[12px] leading-relaxed text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}
