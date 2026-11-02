import { useState, type ReactNode } from "react";

/**
 * Little "?" that explains a setting when people are lost.
 * Hover or tap shows a small card — use next to any label that needs
 * a plain-language "what is this / what do I do".
 */
export function HelpHint({ text, label }: { text: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex shrink-0 items-center">
      <button
        type="button"
        aria-label={typeof label === "string" ? label : "What is this?"}
        title={typeof label === "string" ? label : "What is this?"}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="flex size-5 items-center justify-center rounded-full border border-border bg-muted/60 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
      >
        ?
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute top-6 left-1/2 z-50 w-56 -translate-x-1/2 rounded-xl border border-border bg-popover p-3 text-left text-xs leading-relaxed font-normal text-popover-foreground normal-case shadow-xl"
        >
          {text}
        </span>
      )}
    </span>
  );
}
