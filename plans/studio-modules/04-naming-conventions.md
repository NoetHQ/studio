# Phase 4: Naming Conventions

## Files

| Kind          | Rule                       | Example                                                              |
| ------------- | -------------------------- | -------------------------------------------------------------------- |
| route dir     | kebab-case                 | `print-settings/`                                                    |
| route group   | (lowercase)                | `(curator)/`                                                         |
| dynamic param | camelCase                  | `[sourceId]`, `[page]`                                               |
| module dir    | kebab-case                 | `source-import/`                                                     |
| component     | PascalCase.svelte          | `SourceList.svelte`                                                  |
| TS file       | camelCase.ts               | `formatRelative.ts`                                                  |
| module files  | fixed                      | `index.ts`, `remote.ts`, `store.svelte.ts`, `types.ts`, `helpers.ts` |
| spec file     | PascalCase.yaml, 1 / group | `Source.yaml`                                                        |

Lint (`eslint.config.js`):

- `studio/naming`: route folders + files, module folder, module files, `ui/` files, no code outside modules
- `consistent-type-definitions`: `type` only
- `naming-convention`: type alias suffix `Type` / `Props` / `Store`
- not linted: spec file names, callback prop casing, component patterns below

## Types

- `type`, never `interface`
- entity / status: `SourceType`, `ScanStatusType`
- request / response: `CreateSourceRequestType`, `SourceListResponseType`; ids in path
- decoders (generated): `decodeSourceType`
- store: local `type SourcesStore` in `store.svelte.ts`
- props: `SourceListProps`

## Specs

- group name = file name: `Source.yaml` → `Source:`
- `$ref` from studio root: `./types/Source.yaml#/Source/SourceType`
- optional = not in `required` → `T | null`
- no `nullable:`, `optional:`, `name?:`, top-level arrays
- assumed (provisional): lists `{ items, page: PageInfoType }`, cursor `PageInfoType { nextCursor, hasMore }`, `?cursor=&limit=`, no totals
- assumed (provisional): `ApiErrorType { code, message, details }`
- every response JSON
- enums: string `enum`
- validate with type-crafter MCP `validate-spec` before `gen:types`

## Components

| Kind      | Pattern                 | Example                 |
| --------- | ----------------------- | ----------------------- |
| page root | `{Module}Page`          | `SourceListPage.svelte` |
| list      | `{Entity}List`          | `ScanList.svelte`       |
| row/card  | `{Entity}Row` / `Card`  | `ItemRow.svelte`        |
| panel     | `{Action}{Entity}Panel` | `AddSourcePanel.svelte` |
| form      | `{Entity}Form`          | `ScheduleForm.svelte`   |
| empty     | `{Module}Empty`         | `SourcesEmpty.svelte`   |

- callback props, lowercase: `onselect`, `onretry`
