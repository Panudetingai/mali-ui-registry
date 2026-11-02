# HelpHint

Little "?" that explains a setting when people are lost: hover or tap shows a small popover card. Use next to any label.

## Props
- `text: ReactNode`
- `label?: string` (accessible name / tooltip title, defaults to "What is this?")

## Usage
```tsx
<HelpHint text="Patrol summarizes every reply in your feed.">? shown next to the label</HelpHint>
<label>Patrol <HelpHint text="…" /></label>
```

## Deps
- react
