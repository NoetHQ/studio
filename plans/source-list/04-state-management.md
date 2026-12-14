# State Management

## Objective

- one `$state` store, read via getters, written via named functions

## Tasks

- data, counts, cursors and page starts per page, page index, `lastRequest`, loader, `loadError`, `toggleError`
- `setLoading(request, quiet)` records the request for retry and post-toggle refresh
- no `$effect` anywhere (lint-enforced)

## Outputs

- `store.svelte.ts`

## Validation

- `tests/source-list-store.test.ts`
