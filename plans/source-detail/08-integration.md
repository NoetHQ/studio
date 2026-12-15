# Integration

## Objective

- mount on `/sources/[sourceId]`

## Tasks

- route passes `sourceId` and wires `goto(resolve(…))`: back and removed → `/sources`, edit → `?edit`, ranking → `/ranking/publishers`
- `scan-progress` and `item-list` snippets added when those modules land

## Outputs

- route page

## Validation

- `pnpm build`; open from list, toggle, remove, missing id
