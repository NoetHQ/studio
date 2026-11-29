# Studio Module Map: Overview

- source: "Noet wireframes" canvas, <https://claude.ai/code/artifact/a1831472-cd49-4172-925b-6cf8044d1f2b>
- template: skulls `sveltekit/file-organisation`; per module a `client-module` plan in `plans/<module>/` before build

| Area            | Does                                                                    |
| --------------- | ----------------------------------------------------------------------- |
| Curator         | collect from sources (RSS, web, X, YouTube, newsletter, podcast), scans |
| Composer        | group items into stories, rank, AI draft, editor revise with assistant  |
| Edition Builder | plan print edition, lay out pages, review, preflight, export PDF        |
| Agents          | build + manage AI agents used by other areas                            |

## Scope

In:

- 48 light screens: A1–A18, B1–B17, C1–C13
- 13 dark screens (C1–C13) → global theme (02)
- DashboardNotes changes (below)

Out:

- backend, any server code
- publisher credential management (DashboardNotes)
- new page layouts, ads (C13 "Not in Phase 1")
- dev fixtures (later)

## DashboardNotes → plan

| Change                                          | Lands in                                       |
| ----------------------------------------------- | ---------------------------------------------- |
| central history of authors/sources              | `registry`                                     |
| custom rails (News, Topical, Discovery), AI def | `rails`; rail filter in `story-list`           |
| agent builder + manager                         | `agent-manager`, `agent-builder`               |
| tree view for category + clustering             | `story-tree`; nested tags in `ranking-signals` |
| theming templates for paper                     | `paper-themes`                                 |

## Open

- sign-in flow
- token storage (memory / `sessionStorage` / `localStorage`) + refresh
- dark: OS only or CSS `:has()` toggle (resets on reload)
- SSE + bearer: `EventSource` can't send headers → fetch-stream SSE or token in query
