# Studio

Web app for Noet, an editorial intelligence and newspaper production platform.

Noet takes content from chosen sources to a printed tabloid edition:

1. Add sources, scan on demand or on a schedule
2. Collect items with source and scan history
3. Group related articles into stories, with traced summaries, weighted tags and signals
4. Research, edit and pick stories with AI help
5. Fill a predefined layout, edit freely, export a multi-page print PDF

## Modules

- **Curator**: sources (RSS, websites, X, YouTube, newsletters, podcasts), scans, collected items
- **Composer**: stories, attribution, story assistant, tags, ranking signals
- **Edition Builder**: editions, ten layouts, page editing, print settings, preflight, PDF export

## Scope

- Phase 1: all three modules end to end, print-tested by 2 January 2027
- Phase 1.5: closed user group, 12 editions in two refinement cycles

## Stack

- SvelteKit 3, static SPA (`adapter-static`), Svelte 5 runes only
- UI: `polymorph-ui-components`, styled with CSS variables
- API: `typesafe-api-call` against a separate backend
- Types: `type-crafter` specs in `types/`, generated into `src/generated/`

## Layout

- `types/`: YAML type specs
- `src/generated/`: generated types and decoders, do not edit
- `src/lib/client/modules/<module>/`: all feature code
- `src/routes/`: thin pages that compose modules
- `plans/studio-modules/`: module map and build order

## Develop

```sh
pnpm install
pnpm dev
```

`.env` (see `.env.example`, declared in `src/env.ts`):

```sh
PUBLIC_API_BASE_URL=https://api-beta.noethq.com
PUBLIC_USE_MOCKS=true
```

- `PUBLIC_USE_MOCKS=true`: MSW answers API calls in the browser from `mocks/`; Vercel builds with it on

Checks: `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Deploy

- Vercel: Git integration, push to `release` deploys; `vercel.json` sets output and SPA fallback
- PRs to `release`: `check`, `lint`, `test`, `build` in `.github/workflows/checks.yml`
- AWS (manual): Actions → Deploy to AWS → Run workflow on `release` or `beta`
  - `beta`: version bump from commits, changelog in `changelogs/`
  - `build/` to `s3://<bucket>/<version>/`, `index.html` to root, CloudFront invalidation
  - config: `scripts/cloud-config.ts`, `configs/<branch>.json`, `publish-env` AWS secrets

## Workflow

- Branches: `beta`, `release`
- One PR, one commit; amend for changes
- Conventional Commits, bullet-only body
