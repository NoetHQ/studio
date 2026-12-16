# State Management

## Objective

- one `$state` store with getters and named setters; no `$effect`

## Tasks

- data (null while loading), `loadError`, `toggleError`, `isRemoving`, `removeError`
- `setLoading` clears the previous source so another source never flashes

## Outputs

- `store.svelte.ts`

## Validation

- `tests/source-detail-store.test.ts`
