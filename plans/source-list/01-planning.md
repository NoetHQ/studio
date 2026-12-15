# Planning

## Objective

- one module owns A1 + A2; route only wires callbacks

## Tasks

- screens: A1 `Main.dc.html`, A2 `A2-Sources-empty.dc.html` from the Noet wireframes canvas
- API: `GET /sources`, `PATCH /sources/{id}/enabled`
- URL params: `category`, `health`, `sort`, `q`; other params (e.g. `new`) are kept
- callbacks out: `onadd(category)`, `onimport`, `onopen(id)`, `onscans`; snippet in: `devices` (A15 under `?tab=devices`)

## Outputs

- this plan

## Validation

- screens and API agree with `plans/studio-modules/03-module-boundaries.md`
