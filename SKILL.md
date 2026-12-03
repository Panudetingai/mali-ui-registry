---
name: mali-ui-registry
description: >-
  Installable component registry extracted from the Mali-Cowork house kit. Use this skill when building UI for the user: pick ready-made components here first instead of writing new ones, install or copy them, customize where needed, and keep the Mali design language.
license: Apache-2.0
metadata:
  author: "Panudet"
  version: "1.0.0"
  based-on: "Mali-Cowork src/pages/settings/ui.tsx, extracted verbatim 02/11/2026"
---

# Mali UI Registry — component skill

29 standalone React components, split one-per-file from the real Mali-Cowork settings kit (`@/pages/settings/ui`). Code is VERBATIM — the same code that renders Mali-Cowork's UI. Files may be customized after install; they are yours.

## Live preview
- **Gallery:** https://ui.pndluke.com/ (fallback https://mali-ui-preview.pages.dev/)
- **Per component:** https://ui.pndluke.com/c/{name}
- **Agent entry:** https://ui.pndluke.com/llms.txt · https://ui.pndluke.com/registry.json · https://ui.pndluke.com/manifest.json

## Where things live
- `registry.json` — human/AI-readable catalog (name + one-line description).
- `components/_manifest.json` — machine manifest: file, deps (npm / shadcn / internal), description.
- `components/<name>/<name>.tsx` + `components/<name>/README.md` — each component, self-contained.
- `support/` — cn util, shadcn button/input, and `support/theme/tokens.css` (Mali oklch variables).

## How to pick a component (AI decision flow)
1. Read `registry.json` or grep `components/_manifest.json` for a matching description.
2. Need context? Read that component's `README.md` (props, usage, deps) and its `.tsx` — files are small.
3. Rather write something kit-shaped from scratch? Don't — check whether Field/SettingRow/Notice/EmptyState already covers it. If truly new, follow the design template in the `coding` skill (`references/ui-design-template.md`).

## How to install (two modes)
**A. Installer (preferred when the target is a real project):**
```sh
bun run scripts/install.mjs page-header empty-state status-pill --target /path/to/project
```
What it does: copies the component (+ internal deps it imports) to `src/components/mali/<name>/<name>.tsx`, adds missing shadcn primitives to `src/components/ui/`, the `cn` util to `src/lib/utils.ts`, and Mali tokens to `src/mali-tokens.css`. It never overwrites existing files without `--force`; npm deps are printed, not installed.

**B. Direct copy (no script available — e.g. proposing code in chat):** read the `.tsx` and paste it; mention that the project needs `src/mali-tokens.css` imported in its Tailwind v4 entry CSS, shadcn `button`/`input` if the component lists them, and `"cn"` provided at `@/lib/utils`.

## Install targets (Mali-Cowork itself)
Mali-Cowork already HAS this kit natively at `@/pages/settings/ui`. Do not install the registry into Mali-Cowork — import from there. The registry is for OTHER projects (past chats' pages, portfolio, mali-web, new features).

## Customization rules (so installs still look Mali)
- Edit colors/sizes freely, but keep the design language: oklch tokens, hairlines `border-border/60`, tint-on-tint alpha (`bg-muted/60`) instead of nested boxes, small uppercase section labels, `tracking-tight` headings, `tabular-nums`.
- Never reintroduce `alert()`, hard-coded radius outside the `--radius` scale, or exit animations. Motion stays enter-only (`motion/react`, reduced-motion honored).
- Keep component names/props compatible with the source when customizing (drop-in behavior).
- After changing code here, bump the manifest date and run a build of at least one touched file (`bun build --no-bundle components/<name>/<name>.tsx`) to catch drifted imports.

## Maintenance
- To refresh from source: re-run the extraction against Mali-Cowork `src/pages/settings/ui.tsx` and keep the same folder layout.
- A component is "source of truth" if its README's "Source" line matches current Mali-Cowork code; edit Mali-Cowork first, then extract.
