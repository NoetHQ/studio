# UI Components

## Objective

- port A5 exactly; polymorph components themed via `app.css`

## Tasks

- `SourceDetailPage`: data via `afterNavigate`, fixed header, main and aside scroll on their own, banners
- `SourceConfigPanel`: 400px aside, fields, ranking weight, `Toggle` (`.toggle-switch`), remove as `children`
- `RemoveSourcePanel`: two-step confirm

## Outputs

- `ui/*.svelte`, `--size-aside`, `--size-panel-head`, `.button-ghost`, `.button-danger`, `.link-eyebrow`, `edit.svg`

## Validation

- `tests/source-config-panel.svelte.test.ts`; screenshots vs A5
