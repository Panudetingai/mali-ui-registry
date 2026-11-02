# Dot

A status dot and its words, for a tile's bottom line; `neutral` grays both.

## Props
- `tone: "success" | "warning" | "neutral"`
- `children: ReactNode`

## Usage
```tsx
<Tile meta={<Dot tone="success">Connected</Dot>} … />
```

## Deps
- `@/lib/utils` (cn)
- react
