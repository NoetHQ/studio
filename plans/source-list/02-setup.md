# Setup

## Objective

- module folder, env, mocks

## Tasks

- `src/lib/client/modules/source-list/` with `index.ts`, `remote.ts`, `store.svelte.ts`, `types.ts`, `helpers.ts`, `ui/`
- `src/env.ts`: `PUBLIC_API_BASE_URL` (required), `PUBLIC_USE_MOCKS`; read from `$app/env/public`
- `mocks/` + `static/mockServiceWorker.js`; started in `hooks.client.ts` `init`; failure logs and falls through to the real API
- handlers match `PUBLIC_API_BASE_URL` only, never same-origin page routes

## Outputs

- module skeleton, `src/env.ts`, `.env.example`, `.env.test`, `mocks/`

## Validation

- `pnpm check`; app boots with service workers blocked
