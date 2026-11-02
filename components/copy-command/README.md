# CopyCommand

One-line command in a bordered `code` box with a copy-to-clipboard button (flips to a check for 1.5s).

## Props
- `command: string`
- `className?: string`

## Usage
```tsx
<CopyCommand command="npx mali-cowork login" />
```

## Deps
- shadcn: `@/components/ui/button`
- `@/lib/utils` (cn)
- npm: `lucide-react`
- react
