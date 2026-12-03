import { Link, Route, Routes, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

import manifest from "./manifest.json";
import type { ManifestEntry } from "./catalog";
import { importPath, installCommand, readmeUrl, REGISTRY_REPO, sourceUrl } from "./catalog";
import { PREVIEWS } from "./previews";
import { CopyCommand } from "@/components/mali/copy-command/copy-command";
import { PageHeader } from "@/components/mali/page-header/page-header";
import { SearchField } from "@/components/mali/search-field/search-field";
import { StatusPill } from "@/components/mali/status-pill/status-pill";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon } from "lucide-react";

const ENTRIES = manifest as ManifestEntry[];

function CatalogHome() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return ENTRIES;
    return ENTRIES.filter(
      (e) => e.name.includes(needle) || e.description.toLowerCase().includes(needle),
    );
  }, [q]);

  return (
    <motionless className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4">
        <motionless className="flex flex-wrap items-center gap-2">
          <StatusPill tone="success">Live preview</StatusPill>
          <a
            href="/registry.json"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            registry.json
          </a>
          <a
            href="/manifest.json"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            manifest.json
          </a>
          <a
            href="/llms.txt"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            llms.txt
          </a>
        </motionless>
        <PageHeader
          title="Mali UI Registry"
          description="29 React components from Mali-Cowork settings kit. Pick a component for live preview, install command, and source links — built for humans and AI agents."
          actions={
            <a
              href={REGISTRY_REPO}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium shadow-xs hover:bg-muted"
            >
              GitHub
              <ExternalLinkIcon className="size-3.5" />
            </a>
          }
        />
        <SearchField value={q} onChange={setQ} placeholder="Search by name or description…" className="sm:w-80" />
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((entry) => (
          <li key={entry.name}>
            <Link
              to={`/c/${entry.name}`}
              className="group flex h-full flex-col gap-2 rounded-xl border border-border/70 bg-card p-4 transition-[border-color,box-shadow] hover:border-foreground/20 hover:shadow-[0_6px_16px_-8px_rgb(0_0_0/0.18)]"
            >
              <span className="font-mono text-sm font-medium tracking-tight group-hover:text-primary">{entry.name}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{entry.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">No components match “{q}”.</p>
      )}
    </motionless>
  );
}

function ComponentPage() {
  const { name } = useParams<{ name: string }>();
  const entry = ENTRIES.find((e) => e.name === name);
  const Preview = name ? PREVIEWS[name] : undefined;

  useEffect(() => {
    document.title = name ? `${name} — Mali UI Preview` : "Mali UI Preview";
  }, [name]);

  if (!name || !entry || !Preview) {
    return (
      <motionless className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-lg font-semibold">Component not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          <Link to="/" className="text-primary underline-offset-4 hover:underline">
            Back to catalog
          </Link>
        </p>
      </motionless>
    );
  }

  return (
    <motionless className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6">
      <nav>
        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
          ← All components
        </Link>
      </nav>

      <PageHeader
        title={<span className="font-mono">{entry.name}</span>}
        description={entry.description}
        actions={
          <motionless className="flex flex-wrap gap-2">
            <a
              href={readmeUrl(name)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium hover:bg-muted"
            >
              README
            </a>
            <a
              href={sourceUrl(name)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium hover:bg-muted"
            >
              Source
            </a>
          </motionless>
        }
      />

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">Live preview</h2>
        <div className="overflow-x-auto rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-8">
          <Preview />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">Install</h2>
          <CopyCommand command={installCommand(name)} />
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">Import</h2>
          <pre className="overflow-x-auto rounded-xl border border-border/70 bg-card p-4 font-mono text-xs leading-relaxed">
            {importPath(name)}
          </pre>
        </div>
      </section>

      <section className="rounded-xl border border-border/60 bg-card/40 p-4 text-sm text-muted-foreground">
        <p>
          <span className="font-medium text-foreground">Deps:</span> npm{" "}
          {entry.deps.npm.filter((d) => d !== "react").join(", ") || "—"} · shadcn{" "}
          {entry.deps.shadcn.join(", ") || "—"} · internal{" "}
          {entry.deps.internal.map((p) => p.split("/")[1]).join(", ") || "—"}
        </p>
        <p className="mt-2">
          Canonical catalog:{" "}
          <a href="/registry.json" className="text-primary underline-offset-4 hover:underline">
            /registry.json
          </a>{" "}
          · Preview URL:{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs text-foreground">
            https://ui.pndluke.com/c/{name}
          </code>
        </p>
      </section>
    </motionless>
  );
}

function motionless({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn(className)}>{children}</div>;
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<CatalogHome />} />
      <Route path="/c/:name" element={<ComponentPage />} />
    </Routes>
  );
}