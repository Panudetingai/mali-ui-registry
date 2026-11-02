# TileBadge

The black "NEW" tag next to a name; `free` reads green, `muted` quiet gray.

## Props
- `children: ReactNode`
- `tone?: "dark" | "free" | "muted"` (default `dark`)

## Usage
```tsx
<Tile badge={<TileBadge>NEW</TileBadge>} … />
```

## Deps
- `@/lib/utils` (cn)
- react
