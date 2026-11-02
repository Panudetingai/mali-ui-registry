# TileButton

The small square button in a tile's corner ("+", a check, a chevron); `active` fills it dark.

## Props
- `label: string` (aria-label + title)
- `onClick?: () => void`
- `children: ReactNode`
- `active?: boolean`

## Usage
```tsx
<Tile action={<TileButton label="Enable" onClick={enable}><PlusIcon /></TileButton>} … />
```

## Deps
- `@/lib/utils` (cn)
- react
