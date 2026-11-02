# SettingRow

One setting: label (and why) on the left — with optional icon rendered as a label or div via `htmlFor` — its control on the right, extra `children` full-width below.

## Props
- `icon?: ReactNode`, `label: ReactNode`, `description?: ReactNode`, `control?: ReactNode`
- `children?: ReactNode`, `htmlFor?: string`, `className?: string`

## Usage
```tsx
<SettingRow label="Rich presence" description="Show what you're editing." control={<Switch />}>
```

## Deps
- `@/lib/utils` (cn)
- react
