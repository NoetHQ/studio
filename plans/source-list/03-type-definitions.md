# Type Definitions

## Objective

- generated types for the API, hand-written types only for props and filters

## Tasks

- `types/Source.yaml`: `SourceType`, `SourceHealthType`, `SourceHealthFilterType`, `SourceSortType`, `SourceScheduleRefType`, `SourceListQueryType`, `SourceCountsType`, `SourceListResponseType`, `SetSourceEnabledRequestType`
- list response carries `counts` (A1 needs totals per tab and "Showing x to y of n")
- `types.ts`: `SourceFiltersType`, `SourceStatusType`, props types

## Outputs

- `src/generated/Source.ts` via `pnpm gen:types`

## Validation

- `pnpm check`
