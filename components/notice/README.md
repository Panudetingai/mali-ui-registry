# Notice

Inline `info | warning | danger` notice: icon, title, body, optional action and a dismiss button (`role="alert"` when danger).

## Props
- `tone?: "info" | "warning" | "danger"` (default `info`)
- `title?: ReactNode`
- `children?: ReactNode`
- `action?: ReactNode`
- `onDismiss?: () => void`

## Usage
```tsx
<Notice tone="warning" title="Rate limited" onDismiss={clear}>Retrying in 30s.</Notice>
```

## Deps
- shadcn: `@/components/ui/button`
- `@/lib/utils` (cn)
- npm: `lucide-react`
- react
