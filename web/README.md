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

- `PUBLIC_SITE_URL` is the absolute production origin (for example,
  `https://vocab.example`). It enables canonical URLs, `og:url`, the populated sitemap,
  and the sitemap reference in `robots.txt`. Invalid or missing values are ignored so a
  preview build never publishes a fake canonical host.
- `PUBLIC_PLAUSIBLE_DOMAIN` enables the documented anonymous event families. When it
  is empty, analytics is disabled.
- `PUBLIC_WEB3FORMS_ACCESS_KEY` enables identified participation submissions. Create
  a Web3Forms access key and restrict its allowed domains to the production site. When
  it is empty, forms show a clear unavailable state and collect nothing.

Analytics and forms intentionally use separate adapters. Never pass form values,
email addresses, free text, or provider response data to the analytics wrapper.

Environment variables are compiled into the static site, so configure them during the
production build. In Plausible, register custom-event goals only for the event names in
`src/lib/analytics/events.ts`; optional automatic outbound, form, and file tracking
should remain disabled because those signals are emitted explicitly by the site.

## Deployment-only launch requirements

- Configure the three build-time variables above. Analytics may intentionally remain
  disabled, but `PUBLIC_SITE_URL` and the form access key are required for canonical
  discovery metadata and live participation submissions.
- Verify one real submission for each form intent and each specified Plausible event
  against the production provider accounts; this cannot be proven by a static build.
- Configure the host to serve `404.html` with an HTTP 404 status, redirect HTTP to
  HTTPS, and preserve `/sitemap.xml` and `/robots.txt` as generated.
- Apply production security and caching headers at the host/CDN. Cache fingerprinted
  `/_astro/*` assets immutably, keep HTML revalidatable, and test the final Content
  Security Policy with Plausible, Web3Forms, and Astro's generated scripts.
