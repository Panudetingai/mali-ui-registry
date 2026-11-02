# Pills

Rounded filter pills (a `role="tablist"`); horizontal scroll row with hidden scrollbars (`scroll-hidden`). `solid` renders small square chips with the picked one filled dark; optional per-pill `count`.

## Props
- `value: T`
- `onChange: (value: T) => void`
- `options: { value: T; label: ReactNode; count?: number }[]`
- `label: string`
- `solid?: boolean`

## Usage
```tsx
<Pills label="Category" value={cat} onChange={setCat} options={[{ value: "all", label: "All", count: 12 }, …]} />
```

## Deps
- `@/lib/utils` (cn) + theme `tokens.css` for `.scroll-hidden`
- react
