# Phase 2: Directory Structure

- skulls `file-organisation`, trimmed: only user-set deviations
- deviations: no server zone; no `shared/`, `components/`, `utils/`; specs in top-level `types/`

## Root

```text
studio/
├── types/                  # type-crafter YAML specs
├── mocks/                  # MSW handlers + fixtures, #mocks
├── src/
│   ├── lib/
│   │   ├── assets/         # all images: svg, png, jpg…; imported as #assets/…
│   │   └── client/modules/
│   │       └── [module-name]/
│   ├── generated/          # type-crafter output, never hand-edit
│   ├── routes/
│   ├── app.html
│   ├── app.css
│   ├── env.ts              # defineEnvVars → $app/env/public
│   ├── hooks.client.ts     # init: start mocks when PUBLIC_USE_MOCKS
│   └── app.d.ts
├── static/
├── tests/
├── vite.config.ts
└── tsconfig.json
```

Spec groups: Common, Source, Import, Device, Scan, Item, Registry, Story, Ranking, Rail, Edition, Page, Layout, Print, Theme, Agent.

## Module folder

skulls `client-module`; deviations: `store.svelte.ts` (runes), `helpers.ts` (was `utils.ts`)

```text
src/lib/client/modules/[module-name]/
├── index.ts
├── remote.ts
├── store.svelte.ts
├── types.ts          # hand-written only (types with functions)
├── helpers.ts
└── ui/
    ├── index.ts
    └── *.svelte
```

## Routes

- groups = sections, no URL change
- page = thin: mounts modules, wires callbacks (05)
- data via module `remote.ts`; `+page.ts` only for redirects

```text
src/routes/
├── +layout.ts                        # ssr = false; no session + not /sign-in → /sign-in
├── +layout.svelte                    # shell outside (auth)
├── +page.ts                          # → /sources
├── +error.svelte
├── (auth)/sign-in/+page.svelte
├── (curator)/
│   ├── sources/+page.svelte          # A1, A2; add drawer ?new=<category> (A4, A11–A14)
│   ├── sources/[sourceId]/+page.svelte        # A5; edit drawer ?edit (A18)
│   ├── sources/import/+page.svelte   # A16
│   ├── sources/import/[importId]/+page.svelte # A3, A17
│   ├── sources/devices/+page.svelte  # A15
│   ├── scans/+page.svelte            # A6
│   ├── scans/[scanId]/+page.svelte   # A7
│   ├── scans/schedules/+page.svelte  # A10
│   ├── items/+page.svelte            # A9
│   ├── items/[itemId]/+page.svelte   # A8
│   └── registry/+page.svelte
├── (composer)/
│   ├── stories/+page.svelte          # B1, B2, B8; ?view=list|map|signals|pulse|momentum|tree (B9–B12)
│   ├── stories/[storyId]/+page.svelte         # B3, B14, B15; ?panel=assistant|articles|grouping|media|versions (B4–B6, B16, B17)
│   ├── ranking/+page.svelte          # B7
│   ├── ranking/publishers/+page.svelte        # B13
│   └── ranking/rails/+page.svelte
├── (editions)/
│   ├── editions/+page.svelte         # C1
│   ├── editions/new/+page.svelte     # C2
│   ├── editions/[editionId]/
│   │   ├── +layout.svelte            # edition header
│   │   ├── +page.ts                  # → plan
│   │   ├── plan/+page.svelte         # C3
│   │   ├── fill/+page.svelte         # C5
│   │   ├── pages/+page.ts            # → pages/1
│   │   ├── pages/[page]/+page.svelte # C6; ?view=copyfit (C7) | layout-desk (C8)
│   │   ├── pages/[page]/layouts/+page.svelte  # C4
│   │   ├── review/+page.svelte       # C9
│   │   ├── preflight/+page.svelte    # C11
│   │   └── export/+page.svelte       # C12
│   ├── layouts/+page.svelte          # C13
│   ├── print-settings/+page.svelte   # C10
│   └── themes/+page.svelte
└── (agents)/
    ├── agents/+page.svelte
    └── agents/[agentId]/+page.svelte
```

## Styles

- theme = `app.css` only: primitives (color, font, text, weight, tracking, space, radius, size, shadow, duration) + polymorph theme classes
- components: `var(--…)` tokens only; no raw px, colors, strokes; no token definitions
- polymorph components themed via `classes` (`.nav-item`, `.nav-item-active`, `.art`)
- dark: `@media (prefers-color-scheme: dark)` overrides tokens; CSS only
- illustration geometry (positions, stroke widths, sizes) lives in the SVG asset; colors + fonts from theme
