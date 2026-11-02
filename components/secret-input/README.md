# SecretInput

Password-style input with a show/hide (eye) toggle; spreads all `Input` props except `type`.

## Props
- `Omit<ComponentProps<typeof Input>, "type">`
- `className?: string`

## Usage
```tsx
<SecretInput value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-…" />
```

## Deps
- shadcn: `@/components/ui/input`
- `@/lib/utils` (cn)
- npm: `lucide-react`
- react
