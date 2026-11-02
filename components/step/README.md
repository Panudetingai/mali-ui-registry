# Step

One step of a setup page: a numbered rail on the left (check when `done`), the work on the right; `last` drops the connecting line and bottom padding.

## Props
- `n: number`, `title: ReactNode`, `description?: ReactNode`
- `done?: boolean`, `last?: boolean`, `children?: ReactNode`

## Usage
```tsx
<Step n={1} title="Install" description="Runs in your terminal."><CopyCommand command="…" /></Step>
```

## Deps
- `@/lib/utils` (cn)
- npm: `lucide-react`
- react
