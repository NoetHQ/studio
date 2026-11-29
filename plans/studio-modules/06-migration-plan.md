# Phase 6: Migration Plan (Build Order)

- per module: client-module plan → code → tests → `check` `lint` `test` `build` green → 1 commit on `beta`
- module done: `remote.ts` test (stubbed fetch), store test, 1 component test; tests in `tests/` only, never `src/`
- rollback: revert module commit; `release` only from green `beta`

## Step 0: Foundation

- `types/types.yaml` + `Common.yaml`
- `gen:types` → `./src/generated`
- `PUBLIC_API_BASE_URL` in `.env`
- global tokens in `app.css`
- `auth`, `app-shell`, root layout, `(auth)/sign-in`

## Step 1: Curator

1. `source-list`, `source-detail`
2. `source-editor`: RSS + website, then X, YouTube, newsletter, podcast
3. `scan-history`, `scan-progress`, `scan-results`
4. `scan-schedules`
5. `item-list`, `item-content`
6. `source-import`
7. `devices`
8. `registry` (design pass first)

## Step 2: Composer

1. `story-list`
2. `story-map`, `story-signals`, `story-pulse`, `story-momentum`, `story-tree`
3. `story-reader`, `story-editor`, `story-versions`, `story-regenerate`
4. `story-articles`, `story-grouping`, `story-media`, `story-assistant`
5. `ranking-signals`, `ranking-weights`, `rails` (design pass first)

## Step 3: Edition Builder

1. `edition-list`, `edition-create`, `edition-header`
2. `flatplan`, `story-budget` (+ tray on `/stories`), `story-picker`
3. `layout-library`, `layout-options`
4. `page-canvas`, `copyfit`, `layout-desk`
5. `auto-fill`, `page-review`, `page-notes`, `page-versions`
6. `print-presets`, `paper-themes` (design pass first)
7. `preflight`, `pdf-export`

## Step 4: Agents

1. `agent-manager`, `agent-builder` (design pass first)
