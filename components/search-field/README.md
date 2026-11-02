# SearchField

Bordered search input with a leading search icon (spinner when `busy`), Escape clears, Enter passes through.

## Props
- `value: string`
- `onChange: (value: string) => void`
- `placeholder: string`
- `className?: string`
- `busy?: boolean`

## Usage
```tsx
<SearchField value={q} onChange={setQ} placeholder="Search models…" busy={searching} />
```

## Deps
- shadcn: `@/components/ui/input`
- `@/lib/utils` (cn)
- npm: `lucide-react`
