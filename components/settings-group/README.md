# SettingsGroup

A titled section of a settings page: title/description/actions in a left column on wide windows, rows on the right, hairline between sections, no boxes. `wide` stacks the title on top for full-width content (tile lists); `danger` reads red.

## Props
- `title?: ReactNode`, `description?: ReactNode`, `actions?: ReactNode`, `footer?: ReactNode`
- `children: ReactNode`
- `className?: string`, `wide?: boolean`, `danger?: boolean`, `id?: string`

## Usage
```tsx
<SettingsGroup title="API keys" description="Keys the CLI accepts."><SettingRow … /></SettingsGroup>
```

## Deps
- `@/lib/utils` (cn)
- react
