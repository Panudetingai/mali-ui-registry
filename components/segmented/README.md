# Segmented

A small segmented control (Light | Dark), a `role="radiogroup"` with pill buttons; the active option gets a raised background.

## Props
- `value: T | undefined`
- `onChange: (value: T) => void`
- `options: { value: T; label: ReactNode; icon?: ReactNode }[]`
- `label: string`

## Usage
```tsx
<Segmented label="Theme" value={theme} onChange={setTheme} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
```

## Deps
- `@/lib/utils` (cn)
- react
