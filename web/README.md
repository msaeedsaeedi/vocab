# VOCAB web

Astro website, managed with Bun.

```bash
bun install
bun run dev
bun run check
bun run build
```

## Production configuration

Copy `.env.example` to the deployment environment and configure:

- `PUBLIC_PLAUSIBLE_DOMAIN` enables the documented anonymous event families. When it
  is empty, analytics is disabled.
- `PUBLIC_WEB3FORMS_ACCESS_KEY` enables identified participation submissions. Create
  a Web3Forms access key and restrict its allowed domains to the production site.

Analytics and forms intentionally use separate adapters. Never pass form values,
email addresses, free text, or provider response data to the analytics wrapper.

Environment variables are compiled into the static site, so configure them during the
production build. In Plausible, register custom-event goals only for the event names in
`src/lib/analytics/events.ts`; optional automatic outbound, form, and file tracking
should remain disabled because those signals are emitted explicitly by the site.
