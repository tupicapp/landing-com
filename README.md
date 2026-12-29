[![Better Stack Badge](https://uptime.betterstack.com/status-badges/v1/monitor/2oj1p.svg)](https://uptime.betterstack.com/?utm_source=status_badge)

# tupic.com

The Tupic website: Home, Services (`/products/`), About, Contact, Privacy Policy and Terms of Service.

- Each page is an `index.html` under `src/`. Add a new page to `rollupOptions.input` in `vite.config.js`.
- The header and footer of every page are in `src/partials/`.
- The policy and terms texts are in `src/content/`.
- `<!--mark:moment-->` in a page becomes that service's mark, from `src/content/service-marks.js`.
- `src/public/images/` holds screenshots of the products, taken with sample data only.

The site has no sign-in of its own: **My account** opens accounts.tupic.com, which asks for a sign-in when it needs one.

On `tupic.com` the pages report their uncaught errors to Sentry (`src/error-reporting.js`), with nothing about the visitor.
Any other host, local runs included, sends nothing.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Writes the site to `docs/`.

## Deploy

Commit `docs/` with the source. GitHub Pages serves it from `main`, so a merge to `main` publishes the site.
