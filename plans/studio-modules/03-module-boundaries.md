# Phase 3: Module Boundaries

- granular: one domain job per module, split by screen / panel
- 1 owner per screen; same endpoint in 2 modules ok
- feature modules never import each other; all may import `#generated`
- cross-module = route composes (05)
- UI: polymorph direct, CSS vars, scoped per module; polymorph gap → discuss first

## Shell + auth

| Module      | Screens | Owns                                                                         | API                         |
| ----------- | ------- | ---------------------------------------------------------------------------- | --------------------------- |
| `auth`      | sign-in | sign-in, token, refresh, sign-out, user, roles, permissions, APICaller hooks | `POST /auth/sign-in`, `/me` |
| `app-shell` | all     | sidebar, counts, edition-in-progress card, user menu, Ctrl K, collapse       | `/nav-summary`, `/search`   |

- `auth` start hook → `Authorization: Bearer`; end hook 401 → clear session → `/sign-in`
- permissions → route props: `canSignOff` → `page-review`; `canEditWeights` → `ranking-signals`, `ranking-weights`; `canEditRails` → `rails`

## Curator

| Module           | Screens            | Owns                                                      | API                                                                        |
| ---------------- | ------------------ | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| `source-list`    | A1, A2             | list, category tabs, health summary, search, sort, enable | `/sources`, `PATCH /sources/{id}/enabled`                                  |
| `source-editor`  | A4, A11–A14, A18   | add/edit per category, "test again" validation            | `POST /sources`, `PATCH /sources/{id}`, `POST /sources/validate`           |
| `source-detail`  | A5                 | config, ranking weight link, remove                       | `/sources/{id}`, `DELETE /sources/{id}`                                    |
| `source-import`  | A16, A3, A17       | CSV upload, row review + fix, options, summary, downloads | `POST /imports`, `/imports/{id}/rows`, `POST /imports/{id}/commit`         |
| `devices`        | A15                | phones, health, paused accounts, check, move accounts     | `/devices`, `POST /devices/{id}/check`, `POST /devices/{id}/move-accounts` |
| `scan-history`   | A6                 | runs list, filters, detail, problems, retry, scan all     | scanner contract (below)                                                   |
| `scan-progress`  | A5 panel           | live steps, start / stop one source                       | scanner contract (below)                                                   |
| `scan-results`   | A7                 | results by source, run timeline                           | scanner contract (below)                                                   |
| `scan-schedules` | A10                | schedules, global rules, editor, pause all                | scanner contract (below)                                                   |
| `item-list`      | A9, A5 recent      | list, time + facet filters, preview tabs                  | `/items`, `/items/{id}`                                                    |
| `item-content`   | A8, A7 preview, B5 | extracted text, screenshot, raw HTML, highlights, rescan  | `/items/{id}/content`, `POST /items/{id}/rescan`                           |
| `registry`       | new                | history of authors + sources used                         | `/registry/authors`, `/registry/sources`, `/registry/{kind}/{id}/history`  |

Scanner contract (types in `types/Scan.yaml`, provisional):

- `from` inclusive, `to` exclusive, on `startedAt`; `counts` respect the range; new range resets the cursor

| Endpoint                  | Request                                       | Response                     |
| ------------------------- | --------------------------------------------- | ---------------------------- |
| `GET /scans`              | query `ScanListQueryType`                     | `ScanListResponseType`       |
| `GET /scans/{id}`         | –                                             | `ScanDetailType`             |
| `GET /scans/{id}/results` | –                                             | `ScanResultsResponseType`    |
| `POST /scans`             | `StartScanRequestType` (no `sourceIds` = all) | `ScanType`                   |
| `POST /scans/{id}/stop`   | –                                             | `ScanType`                   |
| `POST /scans/{id}/retry`  | –                                             | `ScanType`                   |
| SSE `/scans/{id}/events`  | –                                             | `ScanProgressType` per event |
| `GET /schedules`          | –                                             | `ScheduleListResponseType`   |
| `POST /schedules`         | `ScheduleRequestType`                         | `ScheduleType`               |
| `PUT /schedules/{id}`     | `ScheduleRequestType`                         | `ScheduleType`               |
| `DELETE /schedules/{id}`  | –                                             | `ScheduleType`               |
| `GET /scan-rules`         | –                                             | `ScanRulesType`              |
| `PUT /scan-rules`         | `ScanRulesType`                               | `ScanRulesType`              |
| any failure               | –                                             | `ApiErrorType`               |

Routes compose:

- `/sources/[sourceId]`: `source-detail` + `scan-progress` + `item-list` (recent) + `source-editor` (`?edit`)
- `/scans/[scanId]`: `scan-results` + `item-content`

## Composer

| Module             | Screens          | Owns                                                        | API                                                              |
| ------------------ | ---------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| `story-list`       | B1, B2, B8       | ranked list, time range, tag + rail filters, building state | `/stories`, `/stories/build-status`                              |
| `story-map`        | B9               | coverage heatmap                                            | `/stories/map`                                                   |
| `story-signals`    | B10              | signal heatmap, sort by signal                              | `/stories/signals`                                               |
| `story-pulse`      | B11              | hourly coverage pulse                                       | `/stories/pulse`                                                 |
| `story-momentum`   | B12              | breaking / building / fading                                | `/stories/momentum`                                              |
| `story-tree`       | new              | category + cluster tree                                     | `/stories/tree`                                                  |
| `story-picker`     | C3 "Add a story" | search + pick stories                                       | `/stories`                                                       |
| `story-reader`     | B3               | reading view, citations, About, prev/next                   | `/stories/{id}`                                                  |
| `story-editor`     | B14              | edit by hand, locked paragraphs, save                       | `PATCH /stories/{id}`                                            |
| `story-versions`   | B14 panel        | versions, compare, restore                                  | `/stories/{id}/versions`                                         |
| `story-regenerate` | B15              | regenerate warning + run                                    | `POST /stories/{id}/regenerate`                                  |
| `story-assistant`  | B6, B3 panel     | selected passage, suggested edits, quick actions, research  | `POST /stories/{id}/assist`, `/stories/{id}/research`            |
| `story-articles`   | B4, B5           | articles in story, highlight passages                       | `/stories/{id}/articles`                                         |
| `story-grouping`   | B16              | merge, move, split, remove articles                         | `POST /stories/{id}/grouping`                                    |
| `story-media`      | B17              | media, rights, lead image, send to edition                  | `/stories/{id}/media`, `POST /stories/{id}/media/{mediaId}/send` |
| `ranking-signals`  | B7               | signal weights, nested tags, story tags, why it ranks       | `/ranking/signals`, `/ranking/tags`                              |
| `ranking-weights`  | B13              | publisher / author weights, overrides, rank preview         | `/ranking/weights`, `POST /ranking/preview`                      |
| `rails`            | new              | custom rails, AI definition, stories per rail               | `/rails`, `/rails/{id}`, `POST /rails/{id}/define`               |

Routes compose:

- `/stories`: view module by `?view` + `story-budget` tray; `onaddtoedition` → `addStoryToBudget`
- `/stories/[storyId]`: `story-reader` / `story-editor` + panel by `?panel` + `story-regenerate`
- B5 preview: `story-articles` `onpreview` → `item-content` in `Sheet`

## Edition Builder

| Module           | Screens  | Owns                                                         | API                                                                       |
| ---------------- | -------- | ------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `edition-list`   | C1       | editions list                                                | `/editions`                                                               |
| `edition-create` | C2       | new edition form                                             | `POST /editions`                                                          |
| `edition-header` | C3–C12   | stage tabs, sign-off count, press countdown                  | `/editions/{id}`                                                          |
| `flatplan`       | C3       | page grid, drag story to page                                | `/editions/{id}/plan`                                                     |
| `story-budget`   | C3, B1   | budget (must/should/nice, words, art, unplaced), tray        | `/editions/{id}/budget`                                                   |
| `layout-options` | C4       | layouts for a page + fit forecast, favour text/photos        | `POST /editions/{id}/pages/{n}/layout-options`                            |
| `layout-library` | C13      | the ten layouts                                              | `/layouts`                                                                |
| `page-canvas`    | C6       | frames, styles, photo props                                  | `/editions/{id}/pages/{n}`                                                |
| `copyfit`        | C7       | cuts, headline options                                       | `POST /editions/{id}/pages/{n}/copyfit`                                   |
| `layout-desk`    | C8       | layout assistant, charts                                     | `POST /editions/{id}/pages/{n}/layout-desk`                               |
| `auto-fill`      | C5       | pages to fill, AI permissions, proposal, apply               | `POST /editions/{id}/fill`, `POST /editions/{id}/fill/{proposalId}/apply` |
| `page-review`    | C9       | status board, send for review, sign off, reopen              | `POST /editions/{id}/pages/{n}/status`                                    |
| `page-notes`     | C9 panel | notes, replies, resolve                                      | `/editions/{id}/pages/{n}/notes`                                          |
| `page-versions`  | C9 panel | versions, compare                                            | `/editions/{id}/pages/{n}/versions`                                       |
| `print-presets`  | C10      | trim, bleed, margins, columns, printer, ink, PDF, spec sheet | `/print-presets`, `/print-presets/{id}`                                   |
| `paper-themes`   | new      | masthead, type, colour, rules templates                      | `/paper-themes`, `/paper-themes/{id}`                                     |
| `preflight`      | C11      | checks, ink heatmap, fix actions                             | `POST /editions/{id}/preflight`, `/editions/{id}/preflight/latest`        |
| `pdf-export`     | C12      | export progress, earlier files, download                     | `POST /editions/{id}/exports`, `/editions/{id}/exports`                   |

Routes compose:

- `/editions/[editionId]/+layout`: `edition-header`
- `/editions/[editionId]/plan`: `flatplan` + `story-budget` + `story-picker`
- `/editions/[editionId]/pages/[page]`: `page-canvas` + `copyfit` / `layout-desk` by `?view`; "Send for review" → `page-review`
- `/editions/[editionId]/review`: `page-review` + `page-notes` + `page-versions`

## Agents

| Module          | Screens | Owns                                  | API                                      |
| --------------- | ------- | ------------------------------------- | ---------------------------------------- |
| `agent-manager` | new     | agents list, status, last run         | `/agents`                                |
| `agent-builder` | new     | instructions, inputs, tools, test run | `/agents/{id}`, `POST /agents/{id}/test` |

## Notes

- 52 feature modules
- design pass first: `registry`, `rails`, `story-tree`, `paper-themes`, agents
- `registry` vs `ranking-weights` overlap → settle in design pass
