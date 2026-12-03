# Mali UI — live preview site

Vite + React gallery for every component in the registry. Deployed to Cloudflare Pages.

| URL | Purpose |
|-----|---------|
| [ui.pndluke.com](https://ui.pndluke.com/) | Public preview (custom domain) |
| [mali-ui-preview.pages.dev](https://mali-ui-preview.pages.dev/) | Pages default hostname |
| `/registry.json` | Human/AI catalog (same as repo root) |
| `/manifest.json` | Machine manifest with npm/shadcn deps |
| `/llms.txt` | Agent onboarding |
| `/c/:name` | Live preview + install/import snippets |

## Develop

```sh
bun install
bun run dev
```

## Deploy

```sh
bun run deploy
```

Custom domain `ui.pndluke.com` is attached to the Pages project `mali-ui-preview`. If the hostname does not resolve, add (or confirm) in Cloudflare DNS for `pndluke.com`:

- **Type:** `CNAME`
- **Name:** `ui`
- **Target:** `mali-ui-preview.pages.dev`
- **Proxy:** proxied (orange cloud)