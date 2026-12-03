import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { LoaderIcon, SearchIcon } from "lucide-react";

export function SearchField({
  value,
  onChange,
  placeholder,
  className,
  busy,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
  /** A search is running somewhere. */
  busy?: boolean;
}) {
  return (
    <div className={cn("relative w-full sm:w-64", className)}>
      {busy ? (
        <LoaderIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
      ) : (
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      )}
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && onChange("")}
        placeholder={placeholder}
        aria-label={placeholder}
        spellCheck={false}
        className="h-9 rounded-lg bg-muted/40 pl-8 text-[13px] shadow-none"
      />
    </div>
  );
}
