# source-detail: Overview

## Goal

- A5 Source detail on mock data: header, configuration, ranking weight, enable, remove

## Scope

- in: header (back link, name, description), configuration panel, ranking weight link, enable toggle, remove with confirm
- out: scan panel (`scan-progress`), recent items (`item-list`), edit drawer (`source-editor`), header scan actions; route passes them as snippets later

## Success Criteria

- matches A5 right column in light and dark
- header fixed, body scrolls
- toggle survives fast clicks and failures; remove returns to `/sources`
- `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm build` green

## Dependencies

- `types/Source.yaml`: `SourceDetailType` and friends (provisional)
- MSW mocks: `GET`, `DELETE /sources/{id}`
