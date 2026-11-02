# TileGrid

1 → 2 → 3 columns of tiles (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-3`).

## Props
- `children: ReactNode`
- `className?: string`

## Usage
```tsx
<TileGrid>{providers.map((p) => <Tile … />)}</TileGrid>
```

## Deps
- `@/lib/utils` (cn)
- react
