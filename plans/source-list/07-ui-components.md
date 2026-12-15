# UI Components

## Objective

- polymorph components, themed via `app.css` classes and tokens

## Tasks

- `SourceListPage`: data via `afterNavigate`, filters → URL, banners, pager
- `SourcesHeader` (shared A1 / A2), `SourceHealthSummary`, `SourceFilters`, `SourceTable`, `SourcesEmpty`
- styles ported from the A1 wireframe CSS (sizes, type, colours); last scan as "12 min ago" / "1 h ago" / "4 days ago"; errors via `Banner`
- table: CSS grid with A1's columns (`1.6fr 110px 120px 1.2fr 52px`), ARIA table roles; below 1100px Category and Schedule hide
- header, tabs, filters and pager fixed; only rows scroll (sticky column headings)
- tabs switch in place: `?tab=devices` renders the `devices` snippet

## Outputs

- `ui/*.svelte`, theme classes and tokens in `src/app.css`

## Validation

- `tests/source-table.svelte.test.ts`, `tests/sources-empty.svelte.test.ts`; screenshots vs A1 / A2

## Polymorph gaps (to discuss)

- `Toggle`: fixed 19px knob travel and no `ariaLabel`; A1's 32×18 switch is a native `button role="switch"`
- `Pill`: text only, no pressed state; category chips are native buttons with `aria-pressed` and a muted count
