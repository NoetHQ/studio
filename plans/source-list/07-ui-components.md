# UI Components

## Objective

- polymorph components wherever one fits, themed via `app.css` classes and tokens

## Tasks

- `SourceListPage`: data via `afterNavigate`, filters → URL, banners, pager
- `SourcesHeader` (shared A1 / A2), `SourceHealthSummary`, `SourceFilters`, `SourceTable`, `SourcesEmpty`
- styles ported from the A1 wireframe CSS (sizes, type, colours); last scan as "12 min ago" / "1 h ago" / "4 days ago"; errors via `Banner`
- `Table` (`.sources-table`, sticky header, `cell` snippet) with A1's fixed columns (110px, 120px, 52px); below 1100px Category and Schedule hide
- `Tabs` (`.page-tabs`) with a `tab` snippet for the count; `Choicebox` radios (`.chip`) for categories; `Toggle` (`.toggle-switch`) per row; `Avatar` in the sidebar
- header, tabs, filters and pager fixed; only rows scroll (sticky column headings)
- tabs switch in place: `?tab=devices` renders the `devices` snippet

## Outputs

- `ui/*.svelte`, theme classes and tokens in `src/app.css`

## Validation

- `tests/source-table.svelte.test.ts`, `tests/sources-empty.svelte.test.ts`; screenshots vs A1 / A2

## Polymorph gaps (to discuss)

- `Toggle`: knob travel fixed at 19px (A1 needs 14px, overridden in `.toggle-switch`); no `ariaLabel`, so the name is the `text` at font-size 0
- `Table`: no header padding / height or per-column width variables; set on `.sources-table th` in `app.css`; `sortable` defaults to true
- `Choicebox`: hover styles beat `selected`, so a hovered selected chip shows the hover colours
