# Field

Form field wrapper: semibold label, control slot, and hint or error text below; `optional` appends "(optional)".

## Props
- `label: ReactNode`
- `htmlFor?: string`
- `hint?: ReactNode`
- `error?: string | null`
- `optional?: boolean`
- `children: ReactNode`

## Usage
```tsx
<Field label="Webhook URL" htmlFor="webhook" hint="HTTPS only."><Input id="webhook" /></Field>
```

## Deps
- react
