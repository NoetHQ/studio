# Planning

## Objective

- one module for the A5 header and configuration; route composes other panels

## Tasks

- API: `GET /sources/{id}`, `PATCH /sources/{id}/enabled`, `DELETE /sources/{id}`
- callbacks out: `onback`, `onedit(id)`, `onranking(id)`, `onremoved`
- snippets in: `actions`, `scan`, `recent`

## Outputs

- this plan

## Validation

- matches `plans/studio-modules/03-module-boundaries.md` (`source-detail` row, route composition)
