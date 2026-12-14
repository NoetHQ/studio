# Phase 5: Dependency Flow

```text
routes          → compose modules, wire callbacks
  ↓
feature modules → own remote / store / ui; never import each other
  ↓
#generated      → type-crafter output only
  ↓
packages        → svelte, polymorph, typesafe-api-call, type-decoder
```

## Imports

- aliases: `"#modules/*": "./src/lib/client/modules/*/index.ts"`, `"#assets/*": "./src/lib/assets/*"`; no `#lib`
- `import { SourceListPage } from '#modules/source-list'`; no `index.js`, no extension
- generated: `#generated` → `./src/generated/index.ts`; module `types.ts` never re-exports
- deep import can't resolve → index-only by construction
- inside a module: relative

## Lint (live, `eslint.config.js`)

- feature module imports another feature module → error (`#generated` allowed)
- relative path into `lib/client/modules` from outside → error
- relative path leaving module → error
- `svelte/store`, `$app/stores`, `createEventDispatcher` → error
- `svelte/valid-compile` error → `on:`, `<slot>` deprecations fail
- runes mode forced (`vite.config.ts`) → `export let`, `$:` fail compile
- image import not from `#assets/`, inline `<svg>`, svg markup or image paths in strings → error
- test files in `src/` → error

## Style lint (live, `stylelint.config.js`)

- raw values for color, fill, stroke, font, spacing, radius, size, shadow, flex → error; use `var(--…)`
- custom property with raw value inside a `.svelte` file → error; tokens only in `app.css`
- `auto` / `all` values → error

## Svelte 5 only

- `$props`, `$state`, `$derived`, snippets + `{@render}`, callback props, `onclick`
- `$effect` banned (lint): `$derived`, event handlers, `afterNavigate`, `onMount` / `onDestroy`
- `$app/state`, not `$app/stores`
- no `<slot>`, `on:`, `createEventDispatcher`, `svelte/store`

## Composition (routes)

- module UI takes snippet props + callback props
- route mounts modules, passes snippets, wires callbacks
- `/sources/[sourceId]`: `SourceDetail` `scan` snippet ← `scan-progress` `ScanProgress`
- `/stories`: `StoryList onaddtoedition` → `story-budget` `addStoryToBudget`

## Remote (`remote.ts`)

```typescript
import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { APICaller, APISuccess } from 'typesafe-api-call';
import { decodeApiErrorType, decodeSourceListResponseType } from '#generated';
import { setError, setSources } from './store.svelte';

export async function fetchSources(cursor: string | null): Promise<void> {
  const url = new URL('/sources', PUBLIC_API_BASE_URL);
  if (cursor) url.searchParams.set('cursor', cursor);
  const result = await APICaller.call(
    { url, method: 'GET' },
    decodeSourceListResponseType,
    decodeApiErrorType
  );
  if (result instanceof APISuccess) setSources(result.response.items);
  else setError(result.response?.message ?? result.errorMessage);
}
```

- one `PUBLIC_API_BASE_URL` for all modules, baked at build (`src/env.ts`, `$app/env/public`)
- mocks: MSW in `mocks/`, matched on `PUBLIC_API_BASE_URL` only; `remote.ts` unchanged
- auth header + 401 via `auth` hooks; remote never touches token

## Store (`store.svelte.ts`)

```typescript
import type { SourceType } from '#generated';

type SourcesStore = {
  data: SourceType[];
  isLoaded: boolean;
  showLoader: boolean;
  error: string | null;
};

const state = $state<SourcesStore>({ data: [], isLoaded: false, showLoader: false, error: null });

export const sourcesStore = {
  get data() {
    return state.data;
  },
  get isLoaded() {
    return state.isLoaded;
  },
  get showLoader() {
    return state.showLoader;
  },
  get error() {
    return state.error;
  }
};

export function setSources(data: SourceType[]): void {
  state.data = data;
  state.isLoaded = true;
  state.showLoader = false;
  state.error = null;
}
```

- read via getters, write via named fns
- `remote.ts` → store; store never imports remote
- tab, view, time range, panel → URL params

## Realtime

- SSE per module in `remote.ts`, updates own store
- bearer header problem: open (00)
