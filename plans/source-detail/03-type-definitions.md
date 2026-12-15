# Type Definitions

## Objective

- generated types for the detail API; props types by hand

## Tasks

- `types/Source.yaml`: `SourceDetailType`, `SourceAddedViaType`, `SourceRankingWeightType`
- `types.ts`: `SourceDetailPageProps`, `SourceConfigPanelProps`, `RemoveSourcePanelProps`

## Outputs

- `src/generated/Source.ts` via `pnpm gen:types`

## Validation

- `pnpm check`
