# UI Components

## Objective

- polymorph components, themed via `app.css` classes and tokens

## Tasks

- `SourceListPage`: data via `afterNavigate`, filters → URL, banners, pager
- `SourcesHeader` (shared A1 / A2), `SourceHealthSummary`, `SourceFilters`, `SourceTable`, `SourcesEmpty`
- last scan via polymorph `RelativeTime`; errors via `Banner`
- below 1100px: Category and Schedule columns hide
- header, tabs, filters and pager fixed; only rows scroll (sticky column headings)
- tabs switch in place: `?tab=devices` renders the `devices` snippet

## Outputs

- `ui/*.svelte`, theme classes and tokens in `src/app.css`

## Validation

- `tests/source-table.svelte.test.ts`, `tests/sources-empty.svelte.test.ts`; screenshots vs A1 / A2

## Polymorph gaps (to discuss)

- `Toggle`: no `ariaLabel` / hidden text; `.row-toggle .text` is visually hidden from the theme
- `Toggle`: knob travel fixed at 19px; `--size-toggle-width` sized to it
- `Pill`: no `aria-pressed` for the active category
