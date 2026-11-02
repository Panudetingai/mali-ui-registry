# Tile

The Integrations tile: logo top-left (`icon`, or a spinner when `busy`), a small action top-right, the name and two lines of description, and a quiet `meta` line at the bottom. `onOpen` puts an invisible overlay button over the tile (acts as a radio when `radio`); `selected` outlines it in the accent.

## Props
- `icon: ReactNode`, `title: ReactNode`, `badge?: ReactNode`, `description?: ReactNode`, `meta?: ReactNode`, `action?: ReactNode`
- `onOpen?: () => void`, `openLabel?: string`, `selected?: boolean`, `radio?: boolean`, `busy?: boolean`, `className?: string`

## Usage
```tsx
<Tile icon={<Logo />} title="OpenAI" description="GPT models." selected radio onOpen={pick} openLabel="Pick OpenAI" />
```

## Deps
- `@/lib/utils` (cn)
- npm: `lucide-react`
- react
