# Phase 1: Assessment

## Repo vs target

- phase 1 + 2 placeholders in: tree, `#modules/*` + `#generated` aliases, 31 route stubs, redirects
- lint for 04 + 05 live
- no specs, no generated types, no modules yet

## Library facts (read from `node_modules`)

typesafe-api-call 5.1.3:

- `APICaller.call(request, decode, decodeError?)` → `APISuccess | APIFailure`
- `APIRequest` = `RequestInit` + `url: URL` + `method`
- `APIFailure`: `errorMessage`, `errorCode`, `response` (decoded error | null)
- skulls sample `response.error?.message` wrong → `failure.response?.message ?? failure.errorMessage`
- start hooks run on same request object right before `fetch` → can set `Authorization`
- `registerEndHook` → global 401 handling

type-crafter 0.23.0:

- `type-crafter generate typescript-with-decoders <entry> <out> SingleFile SingleFile`
- runtime dep `type-decoder` ^2.3 (installed: 2.3.1)

Kit 3 aliases:

- `imports` pattern `"#modules/*": "./src/lib/client/modules/*/index.ts"` works in check + build
- deep path (`#modules/x/store`) fails to resolve → index-only by construction

## Canvas

- 61 boards: 48 light, 13 dark
- every screen: sidebar, counts, edition-in-progress card, user, Ctrl K
- tokens from boards: Inter, Newsreader, JetBrains Mono, accent `#B4441C`, ground `#F1EFEA`

## ecommxy

- copy: `types.yaml` entry with `groupedTypes` `$ref`s, root-relative `$ref`, generated output committed
- skip: auth header per call, failures collapsed to `null`, prettier over generated files
