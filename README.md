# mali-ui-registry

**29 installable React components** from the [Mali-Cowork](https://github.com/Panudetingai/Mali-Cowork) house UI kit (`src/pages/settings/ui.tsx`). Each lives in its own folder; copy only what you need and customize the files in your app.

## Live preview (humans & AI)

- **Site:** [ui.pndluke.com](https://ui.pndluke.com/) (fallback: [mali-ui-preview.pages.dev](https://mali-ui-preview.pages.dev/))
- **Catalog JSON:** [/registry.json](https://ui.pndluke.com/registry.json) · [/manifest.json](https://ui.pndluke.com/manifest.json) · [/llms.txt](https://ui.pndluke.com/llms.txt)
- **Per component:** `https://ui.pndluke.com/c/<name>` (e.g. [empty-state](https://ui.pndluke.com/c/empty-state))

Build & deploy locally from `preview/`:

```sh
cd preview && bun install && bun run deploy
```

## Requirements (target project)

- React 19, Tailwind CSS v4 (CSS-first), path alias `@/` → `src/`
- Import Mali tokens once in your entry CSS (installer drops `src/mali-tokens.css`):

```css
/* src/index.css */
@import "tailwindcss";
@import "./mali-tokens.css";
```

- Install npm packages the installer prints (commonly `lucide-react`, `motion/react`, `clsx`, `tailwind-merge` for `cn`)

## One-time setup

```sh
git clone https://github.com/Panudetingai/mali-ui-registry.git
cd mali-ui-registry
```

Point `--target` at the root of the app that should receive files (must have or will get `src/components/mali/…`).

### Install several components at once

```sh
bun run scripts/install.mjs page-header empty-state status-pill field --target ../my-app
```

The script:

- Copies each component to `src/components/mali/<name>/<name>.tsx`
- Pulls **internal** dependencies (e.g. `section-header` also installs `page-header`)
- Adds `support/components/ui/button.tsx` and `input.tsx` only if missing
- Writes `src/lib/utils.ts` (`cn`) and `src/mali-tokens.css` if missing
- Skips existing files unless you pass `--force`

After install, run the npm installs printed at the end, then import:

```tsx
import { PageHeader } from "@/components/mali/page-header/page-header";
```

## Component index

| Component | Install | Import |
|-----------|---------|--------|
| [`section-header`](components/section-header/README.md) | `bun run scripts/install.mjs section-header --target <dir>` | `SectionHeader` |
| [`group-label`](components/group-label/README.md) | `bun run scripts/install.mjs group-label --target <dir>` | `GroupLabel` |
| [`settings-section`](components/settings-section/README.md) | `bun run scripts/install.mjs settings-section --target <dir>` | `SettingsSection` |
| [`empty-state`](components/empty-state/README.md) | `bun run scripts/install.mjs empty-state --target <dir>` | `EmptyState` |
| [`icon-tile`](components/icon-tile/README.md) | `bun run scripts/install.mjs icon-tile --target <dir>` | `IconTile` |
| [`status-pill`](components/status-pill/README.md) | `bun run scripts/install.mjs status-pill --target <dir>` | `StatusPill` |
| [`notice`](components/notice/README.md) | `bun run scripts/install.mjs notice --target <dir>` | `Notice` |
| [`copy-command`](components/copy-command/README.md) | `bun run scripts/install.mjs copy-command --target <dir>` | `CopyCommand` |
| [`secret-input`](components/secret-input/README.md) | `bun run scripts/install.mjs secret-input --target <dir>` | `SecretInput` |
| [`field`](components/field/README.md) | `bun run scripts/install.mjs field --target <dir>` | `Field` |
| [`key-value-editor`](components/key-value-editor/README.md) | `bun run scripts/install.mjs key-value-editor --target <dir>` | `KeyValueEditor` |
| [`settings-group`](components/settings-group/README.md) | `bun run scripts/install.mjs settings-group --target <dir>` | `SettingsGroup` |
| [`settings-page`](components/settings-page/README.md) | `bun run scripts/install.mjs settings-page --target <dir>` | `SettingsPage` |
| [`setting-row`](components/setting-row/README.md) | `bun run scripts/install.mjs setting-row --target <dir>` | `SettingRow` |
| [`segmented`](components/segmented/README.md) | `bun run scripts/install.mjs segmented --target <dir>` | `Segmented` |
| [`steps`](components/steps/README.md) | `bun run scripts/install.mjs steps --target <dir>` | `Steps` |
| [`help-hint`](components/help-hint/README.md) | `bun run scripts/install.mjs help-hint --target <dir>` | `HelpHint` |
| [`page-header`](components/page-header/README.md) | `bun run scripts/install.mjs page-header --target <dir>` | `PageHeader` |
| [`section-label`](components/section-label/README.md) | `bun run scripts/install.mjs section-label --target <dir>` | `SectionLabel` |
| [`pills`](components/pills/README.md) | `bun run scripts/install.mjs pills --target <dir>` | `Pills` |
| [`search-field`](components/search-field/README.md) | `bun run scripts/install.mjs search-field --target <dir>` | `SearchField` |
| [`tile-grid`](components/tile-grid/README.md) | `bun run scripts/install.mjs tile-grid --target <dir>` | `TileGrid` |
| [`tile-badge`](components/tile-badge/README.md) | `bun run scripts/install.mjs tile-badge --target <dir>` | `TileBadge` |
| [`tile-button`](components/tile-button/README.md) | `bun run scripts/install.mjs tile-button --target <dir>` | `TileButton` |
| [`tile`](components/tile/README.md) | `bun run scripts/install.mjs tile --target <dir>` | `Tile` |
| [`dot`](components/dot/README.md) | `bun run scripts/install.mjs dot --target <dir>` | `Dot` |
| [`flat-rows`](components/flat-rows/README.md) | `bun run scripts/install.mjs flat-rows --target <dir>` | `FlatRows` |
| [`step`](components/step/README.md) | `bun run scripts/install.mjs step --target <dir>` | `Step` |
| [`page-enter`](components/page-enter/README.md) | `bun run scripts/install.mjs page-enter --target <dir>` | `PageEnter` |

## Install each component

### `section-header`

A tab's title row: the same as PageHeader, for pages without a sub-page.

```sh
bun run scripts/install.mjs section-header --target /path/to/your-project
```

```tsx
import { SectionHeader } from "@/components/mali/section-header/section-header";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | page-header |

Props and examples: [components/section-header/README.md](components/section-header/README.md)

### `group-label`

Alias for SectionLabel: a small uppercase label over a group.

```sh
bun run scripts/install.mjs group-label --target /path/to/your-project
```

```tsx
import { GroupLabel } from "@/components/mali/group-label/group-label";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | section-label |

Props and examples: [components/group-label/README.md](components/group-label/README.md)

### `settings-section`

Simple flex column container (gap-4) for stacking settings content.

```sh
bun run scripts/install.mjs settings-section --target /path/to/your-project
```

```tsx
import { SettingsSection } from "@/components/mali/settings-section/settings-section";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/settings-section/README.md](components/settings-section/README.md)

### `empty-state`

Dashed placeholder box with icon, title, description and optional action.

```sh
bun run scripts/install.mjs empty-state --target /path/to/your-project
```

```tsx
import { EmptyState } from "@/components/mali/empty-state/empty-state";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/empty-state/README.md](components/empty-state/README.md)

### `icon-tile`

Small muted square that frames an icon at tile size.

```sh
bun run scripts/install.mjs icon-tile --target /path/to/your-project
```

```tsx
import { IconTile } from "@/components/mali/icon-tile/icon-tile";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/icon-tile/README.md](components/icon-tile/README.md)

### `status-pill`

Rounded status chip with success/warning/danger/neutral/pending tones; pending pulses.

```sh
bun run scripts/install.mjs status-pill --target /path/to/your-project
```

```tsx
import { StatusPill } from "@/components/mali/status-pill/status-pill";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/status-pill/README.md](components/status-pill/README.md)

### `notice`

Inline info/warning/danger notice with icon, optional action and dismiss button.

```sh
bun run scripts/install.mjs notice --target /path/to/your-project
```

```tsx
import { Notice } from "@/components/mali/notice/notice";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | button | none |

Props and examples: [components/notice/README.md](components/notice/README.md)

### `copy-command`

One-line command box with a copy-to-clipboard button that flips to a check.

```sh
bun run scripts/install.mjs copy-command --target /path/to/your-project
```

```tsx
import { CopyCommand } from "@/components/mali/copy-command/copy-command";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | button | none |

Props and examples: [components/copy-command/README.md](components/copy-command/README.md)

### `secret-input`

Password-style input with a show/hide (eye) toggle.

```sh
bun run scripts/install.mjs secret-input --target /path/to/your-project
```

```tsx
import { SecretInput } from "@/components/mali/secret-input/secret-input";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | input | none |

Props and examples: [components/secret-input/README.md](components/secret-input/README.md)

### `field`

Form field wrapper: label, control slot, hint or error below, optional-marking.

```sh
bun run scripts/install.mjs field --target /path/to/your-project
```

```tsx
import { Field } from "@/components/mali/field/field";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/field/README.md](components/field/README.md)

### `key-value-editor`

Editable list of name→value pairs (env vars, headers); also exports KeyValueRow, toRows, toRecord.

```sh
bun run scripts/install.mjs key-value-editor --target /path/to/your-project
```

```tsx
import { KeyValueEditor } from "@/components/mali/key-value-editor/key-value-editor";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | button, input | secret-input |

Props and examples: [components/key-value-editor/README.md](components/key-value-editor/README.md)

### `settings-group`

Titled settings section: left column on wide windows, hairline between sections, no boxes; wide/danger variants.

```sh
bun run scripts/install.mjs settings-group --target /path/to/your-project
```

```tsx
import { SettingsGroup } from "@/components/mali/settings-group/settings-group";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/settings-group/README.md](components/settings-group/README.md)

### `settings-page`

Page wrapper: its header, then sections ([&>header]:pb-7).

```sh
bun run scripts/install.mjs settings-page --target /path/to/your-project
```

```tsx
import { SettingsPage } from "@/components/mali/settings-page/settings-page";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/settings-page/README.md](components/settings-page/README.md)

### `setting-row`

One setting: label/description (with optional icon) on the left, control on the right.

```sh
bun run scripts/install.mjs setting-row --target /path/to/your-project
```

```tsx
import { SettingRow } from "@/components/mali/setting-row/setting-row";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/setting-row/README.md](components/setting-row/README.md)

### `segmented`

Small segmented control (Light | Dark) as a radiogroup with pressed active segment.

```sh
bun run scripts/install.mjs segmented --target /path/to/your-project
```

```tsx
import { Segmented } from "@/components/mali/segmented/segmented";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/segmented/README.md](components/segmented/README.md)

### `steps`

Numbered 1→3 column how-it-works steps.

```sh
bun run scripts/install.mjs steps --target /path/to/your-project
```

```tsx
import { Steps } from "@/components/mali/steps/steps";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/steps/README.md](components/steps/README.md)

### `help-hint`

Little '?' button showing a plain-language tooltip card on hover or tap.

```sh
bun run scripts/install.mjs help-hint --target /path/to/your-project
```

```tsx
import { HelpHint } from "@/components/mali/help-hint/help-hint";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/help-hint/README.md](components/help-hint/README.md)

### `page-header`

Page/sub-page title row with icon or media, description, actions and a Back button.

```sh
bun run scripts/install.mjs page-header --target /path/to/your-project
```

```tsx
import { PageHeader } from "@/components/mali/page-header/page-header";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | none | none |

Props and examples: [components/page-header/README.md](components/page-header/README.md)

### `section-label`

Small UPPERCASE section label with an optional action slot.

```sh
bun run scripts/install.mjs section-label --target /path/to/your-project
```

```tsx
import { SectionLabel } from "@/components/mali/section-label/section-label";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/section-label/README.md](components/section-label/README.md)

### `pills`

Rounded filter pill tablist with optional counts; solid variant renders square chips; uses .scroll-hidden from tokens.css.

```sh
bun run scripts/install.mjs pills --target /path/to/your-project
```

```tsx
import { Pills } from "@/components/mali/pills/pills";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/pills/README.md](components/pills/README.md)

### `search-field`

Bordered search input with search/busy icon and Escape-to-clear.

```sh
bun run scripts/install.mjs search-field --target /path/to/your-project
```

```tsx
import { SearchField } from "@/components/mali/search-field/search-field";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | input | none |

Props and examples: [components/search-field/README.md](components/search-field/README.md)

### `tile-grid`

1→2→3 column grid for tiles.

```sh
bun run scripts/install.mjs tile-grid --target /path/to/your-project
```

```tsx
import { TileGrid } from "@/components/mali/tile-grid/tile-grid";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/tile-grid/README.md](components/tile-grid/README.md)

### `tile-badge`

Small NEW/free/muted tag for tile names.

```sh
bun run scripts/install.mjs tile-badge --target /path/to/your-project
```

```tsx
import { TileBadge } from "@/components/mali/tile-badge/tile-badge";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/tile-badge/README.md](components/tile-badge/README.md)

### `tile-button`

Small square corner button for tiles; active fills dark.

```sh
bun run scripts/install.mjs tile-button --target /path/to/your-project
```

```tsx
import { TileButton } from "@/components/mali/tile-button/tile-button";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/tile-button/README.md](components/tile-button/README.md)

### `tile`

Integrations tile: logo, corner action, title + badge, two-line description, meta line; optional radio/selected/busy states.

```sh
bun run scripts/install.mjs tile --target /path/to/your-project
```

```tsx
import { Tile } from "@/components/mali/tile/tile";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | none | none |

Props and examples: [components/tile/README.md](components/tile/README.md)

### `dot`

Status dot and its words, for a tile's bottom line.

```sh
bun run scripts/install.mjs dot --target /path/to/your-project
```

```tsx
import { Dot } from "@/components/mali/dot/dot";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/dot/README.md](components/dot/README.md)

### `flat-rows`

Box-less rows separated by hairlines (divide-y border-y).

```sh
bun run scripts/install.mjs flat-rows --target /path/to/your-project
```

```tsx
import { FlatRows } from "@/components/mali/flat-rows/flat-rows";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| none | none | none |

Props and examples: [components/flat-rows/README.md](components/flat-rows/README.md)

### `step`

Setup-page step: numbered rail on the left (check when done), work on the right.

```sh
bun run scripts/install.mjs step --target /path/to/your-project
```

```tsx
import { Step } from "@/components/mali/step/step";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| lucide-react | none | none |

Props and examples: [components/step/README.md](components/step/README.md)

### `page-enter`

Sub-page slide-in animation wrapper (opacity + x-shift).

```sh
bun run scripts/install.mjs page-enter --target /path/to/your-project
```

```tsx
import { PageEnter } from "@/components/mali/page-enter/page-enter";
```

| Extra npm | shadcn | Siblings copied automatically |
|-----------|--------|-------------------------------|
| motion/react | none | none |

Props and examples: [components/page-enter/README.md](components/page-enter/README.md)


## AI agents

- Catalog: [`registry.json`](registry.json) and [`components/_manifest.json`](components/_manifest.json)
- Workflow and design rules: [`SKILL.md`](SKILL.md)

## Repo layout

```
mali-ui-registry/
├── SKILL.md
├── registry.json
├── scripts/install.mjs
├── components/<name>/   # .tsx + README.md
└── support/             # cn, shadcn primitives, oklch tokens
```

## License

Apache-2.0 — same spirit as Mali-Cowork; components are extracted verbatim for reuse in your projects.
