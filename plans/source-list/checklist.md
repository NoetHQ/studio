# Checklist

## Implementation Checklist

### Phase 1: Planning

- [x] A1, A2 mapped to one module
- [x] API and URL params fixed

### Phase 2: Setup

- [x] module folder, `src/env.ts`, mocks, client init hook

### Phase 3: Type Definitions

- [x] `types/Source.yaml`, `pnpm gen:types`

### Phase 4: State Management

- [x] store with getters and setters, no `$effect`

### Phase 5: API Integration

- [x] list fetch with stale-response guard, retry, toggle queue

### Phase 6: Utilities

- [x] filter parsing and URL building

### Phase 7: UI Components

- [x] page, header, summary, filters, table, empty state
- [ ] polymorph gaps: Toggle label, Toggle knob travel, Pill pressed state

### Phase 8: Integration

- [x] `/sources` route

### Verification

- [x] `pnpm check`
- [x] `pnpm lint`
- [x] `pnpm test`
- [x] `pnpm build`
