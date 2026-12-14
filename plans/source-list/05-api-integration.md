# API Integration

## Objective

- `typesafe-api-call` + generated decoders; failures keep the API message

## Tasks

- `fetchSources(filters, pageIndex, { quiet })`: request ids, older responses dropped; empty later page steps back
- `refetchSources()`: retries the last request
- `toggleSource(id, enabled)`: optimistic; per-source queue, only the latest click applies; failure reverts and sets `toggleError`; success refreshes with the latest request

## Outputs

- `remote.ts`

## Validation

- `tests/source-list-remote.test.ts` against MSW handlers (`msw/node`)
