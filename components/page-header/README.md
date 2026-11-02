# PageHeader

A page's title row: title, description, actions, optional framed `icon` (or raw `media`), and a `back` button for sub-pages.

## Props
- `title: ReactNode`, `description?: ReactNode`, `actions?: ReactNode`
- `icon?: ReactNode`, `media?: ReactNode`
- `back?: { label: string; onClick: () => void }`

## Usage
```tsx
<PageHeader title="Model" icon={<GptLogo />} description="Default model for replies." back={{ label: "Models", onClick: goBack }} />
```

## Deps
- `@/lib/utils` (cn)
- npm: `lucide-react`
- react
