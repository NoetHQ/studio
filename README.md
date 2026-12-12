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

`.env`:

```sh
PUBLIC_API_BASE_URL=
```

Checks: `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Deploy

Pushes to `beta` and `release` run `.github/workflows/deploy.yml`, which runs `pnpm deploy` (`scripts/deploy.ts`, on Bun):

1. Detect branch: `beta`, `release`, anything else is `dev` (no deploy)
2. On `beta`, bump the version from Conventional Commits since the last tag and write `changelogs/YYYY-MM.md`
3. Write `.env.<branch>` from `configs/<branch>.json`, build with assets served from `<appEndpoint>/<version>`
4. Lint, type check, test (test failures warn, they do not block)
5. Sync `build/` to `s3://<bucket>/<version>/` with a one-year cache, copy `index.html` to the bucket root uncached
6. Invalidate `/index.html` in CloudFront, tag `<branch>/<version>`
7. On `beta`, commit the version bump and changelog, then push the commit and tags

Setup:

- `scripts/cloud-config.ts`: bucket and CloudFront distribution per branch
- `configs/beta.json`, `configs/release.json`: `appEndpoint` (the domain) and `apiBaseUrl`
- GitHub environment `publish-env` with secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`
- CloudFront: default root object `index.html`, and 403/404 errors served as `/index.html` with 200 for SPA routes

## Workflow

- Branches: `beta`, `release`
- One PR, one commit; amend for changes
- Conventional Commits, bullet-only body
