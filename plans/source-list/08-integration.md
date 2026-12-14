# Integration

## Objective

- mount on `/sources`, wire navigation

## Tasks

- `src/routes/(curator)/sources/+page.svelte`: `SourceListPage` + `goto(resolve(…))` callbacks
- add opens `?new=<category>` and keeps current filters

## Outputs

- route page

## Validation

- `pnpm build`; static build with mocks loads `/sources` and filtered URLs, reload included
