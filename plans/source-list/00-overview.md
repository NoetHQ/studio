# source-list: Overview

## Goal

- A1 Sources list and A2 empty state, on mock data until the backend exists

## Scope

- in: list, health summary, category / health / sort / search filters, cursor paging, enable toggle, empty state
- out: add / edit drawer (`source-editor`), import (`source-import`), devices tab (`devices`), source detail (`source-detail`)

## Success Criteria

- matches A1, A2 in light and dark
- filters live in the URL; back / forward and reload restore them
- toggles survive fast clicks and API failures; stale list responses never win
- `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm build` green

## Dependencies

- `types/Source.yaml` (provisional until the backend confirms)
- MSW mocks (`mocks/`), `PUBLIC_USE_MOCKS=true`
