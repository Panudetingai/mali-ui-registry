# KeyValueEditor

Editable list of name → value pairs (env vars, HTTP headers); value column uses `SecretInput`. Enter adds a row. Also exports `KeyValueRow`, `toRows(record)` and `toRecord(rows)` converters.

## Props
- `rows: KeyValueRow[]`
- `onChange: (rows: KeyValueRow[]) => void`
- `keyPlaceholder: string`
- `valuePlaceholder: string`
- `addLabel: string`
- `invalidKey?: (key: string) => boolean`

## Usage
```tsx
<KeyValueEditor rows={toRows(env)} onChange={(r) => setEnv(toRecord(r))} keyPlaceholder="KEY" valuePlaceholder="value" addLabel="Add variable" />
```

## Deps
- shadcn: `@/components/ui/button`, `@/components/ui/input`
- internal: `../secret-input/secret-input`
- npm: `lucide-react`
- react
