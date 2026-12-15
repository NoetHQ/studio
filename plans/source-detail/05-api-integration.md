# API Integration

## Objective

- `typesafe-api-call` + generated decoders; API messages kept

## Tasks

- `fetchSource(id)`: stale responses dropped
- `toggleSource(id, enabled)`: optimistic, queued, applies only if it still matches the switch; failure reverts
- `removeSource(id)`: returns success; failure kept for the banner

## Outputs

- `remote.ts`

## Validation

- `tests/source-detail-remote.test.ts` against MSW (`msw/node`)
