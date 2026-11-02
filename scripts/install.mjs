#!/usr/bin/env bun
// Mali UI Registry installer
//   bun run scripts/install.mjs <component-name...> --target /path/to/project [--force]
//
// Copies the requested (and required internal) components into the target's
//     src/components/mali/<name>/<name>.tsx
// plus the shadcn primitives they need (only if missing) and the design tokens.
// Never overwrites an existing target file unless --force.

import { join, dirname, relative, resolve } from "node:path";
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { existsSync } from "node:fs";

const REPO = new URL("..", import.meta.url).pathname;

const args = process.argv.slice(2);
const force = args.includes("--force");
const ti = args.indexOf("--target");
if (ti === -1 || !args[ti + 1]) {
  console.error("Usage: bun run scripts/install.mjs <component...> --target <project-dir> [--force]");
  process.exit(1);
}
const target = resolve(args[ti + 1]);
const names = args.filter((a, i) => a && !a.startsWith("--") && i !== ti + 1);
if (names.length === 0) {
  console.error("No components given. See registry.json or components/_manifest.json.");
  process.exit(1);
}

const manifest = JSON.parse(await readFile(join(REPO, "components/_manifest.json"), "utf8"));
const byName = Object.fromEntries(manifest.map((m) => [m.name, m]));

async function ensureFile(dest, src, note) {
  if (existsSync(dest) && !force) {
    console.log(`  skip (exists): ${relative(target, dest)}`);
    return;
  }
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, await readFile(src));
  console.log(`  ${note}: ${relative(target, dest)}`);
}

async function install(name) {
  const m = byName[name];
  if (!m) {
    console.error(`Unknown component: ${name}. Known: ${manifest.map((c) => c.name).join(", ")}`);
    process.exit(1);
  }
  // The component + its internal siblings keep the same folder layout, so
  // relative imports keep working as copied.
  const wanted = new Map([[m.file, m]]);
  for (const rel of m.deps.internal ?? []) {
    const depName = rel.split("/")[1];
    const dep = byName[depName];
    if (!dep) { console.error(`Manifest is missing internal dep "${depName}" of ${name}`); process.exit(1); }
    wanted.set(dep.file, dep);
  }
  for (const [file, comp] of wanted) {
    const dest = join(target, "src/components/mali", file.replace(/^components\//, ""));
    await ensureFile(dest, join(REPO, file), `installed #${comp.name}`);
  }
  // shadcn primitives resolved from @/ paths (do not overwrite user's own)
  for (const p of m.deps.shadcn ?? []) {
    await ensureFile(join(target, `src/components/ui/${p}.tsx`), join(REPO, `support/components/ui/${p}.tsx`), "support ui");
  }
  for (const p of m.deps.npm ?? []) {
    if (p !== "react") console.log(`  npm dep needed: ${p}`);
  }
}

for (const n of names) await install(n);

// Theme tokens: the kit expects Mali's oklch variables (text-border/60 sub-language etc.)
await ensureFile(join(target, "src/mali-tokens.css"), join(REPO, "support/theme/tokens.css"), "theme tokens");
await ensureFile(join(target, "src/lib/utils.ts"), join(REPO, "support/lib/cn.ts"), "cn util");

console.log(`
Done (${names.join(", ")}).

Follow-ups for the target project (Tailwind v4):
  1. import "./mali-tokens.css";   /* inside src/index.css */
  2. npm i ${[...new Set(names.flatMap(n => byName[n].deps.npm.filter(d => d !== "react")))].join(" ") || "(already satisfied)"}
  3. import { PageHeader } from "@/components/mali/page-header/page-header";
    — replace with the components you installed (paths are printed above).
All files were copied permissively; edit them freely — they are yours now.
`);
