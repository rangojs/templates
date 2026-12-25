# Rango app on Cloudflare Workers

A [React Server Components](https://react.dev/reference/rsc/server-components) app powered by [`@rangojs/router`](https://www.npmjs.com/package/@rangojs/router), running on Cloudflare Workers with Vite and Tailwind CSS.

## Commands

```sh
npm run dev        # Vite dev server (Workers runtime via the Cloudflare plugin)
npm run build      # production build to .cloudflare/output/
npm run preview    # serve the production build locally in workerd
npm run deploy     # build and deploy with cf, Cloudflare's CLI
npm run generate   # regenerate committed route maps
npm test           # run unit tests
npm run typecheck  # tsc --noEmit
npm run lint       # oxlint
npm run format     # oxfmt check
npm run check      # typecheck + tests + lint + format
```

Requires Node.js 24 or newer.

## Project layout

- `src/worker.rsc.tsx` — the Worker entry (`entrypoint` in `cloudflare.config.ts`); forwards requests to the router.
- `src/router.tsx` — the router: URL patterns, route names, and the document component.
- `src/env.ts` — typed Workers bindings. Add KV/D1/R2 bindings and secrets in `cloudflare.config.ts`, then mirror them in `AppBindings` and read them via the request context.
- `src/components/Document.tsx` — the HTML shell (client component). It renders the router's document components: `Html.Meta` (tags from the `Meta` handle), `Html.Scripts` in `<head>` and `<body>` (scripts from the `Script` handle), and `Html.ScrollRestoration` (scroll position on back/forward). Tailwind is wired here via `styles.css?url`.
- `src/components/pages/` — route handlers (server functions receiving a `HandlerContext`).
- `src/actions/` — `"use server"` functions callable from client components.
- `test/router.test.ts` — route-map drift test using `@rangojs/router/testing`.
- `src/router.named-routes.gen.ts` — generated global route names for `Handler<"name">` and `ctx.reverse()`; commit it.
- `src/router.gen.ts` — generated local route map used by `useReverse()` in client components; run `npm run generate` after route changes and commit it.

`npm run deploy` runs `cf deploy`, which builds the app with Vite and uploads
the result. Run `npx cf auth login` once before the first deploy, and
`npx cf deploy --dry-run` to see what it would upload.

Declare every secret in `cloudflare.config.ts` with `bindings.secret()`, and put
local values in `.dev.vars`. A secret that is not declared never reaches the
Worker.

## Note on the counter demo

The demo count lives in Worker instance memory, so it resets between isolates. Bind KV or D1 for real persistence.
