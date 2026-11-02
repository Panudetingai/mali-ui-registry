# StatusPill

Rounded status chip with tones: `success | warning | danger | neutral | pending`; `pending` shows a pulsing dot.

## Props
- `tone: Tone` (`"success" | "warning" | "danger" | "neutral" | "pending"`)
- `children: ReactNode`
- `className?: string`

## Usage
```tsx
<StatusPill tone="success">Connected</StatusPill>
```

## Deps
- `@/lib/utils` (cn)
- react

Note: `Tone`/`TONES` are private to this file (only used here in the source kit).
