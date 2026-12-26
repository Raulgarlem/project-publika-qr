# PublikaQR | Iconify API validation

**Issue:** PLN-07 · **Status:** HTTP contract verified, browser smoke test pending

## MVP decision

Use the public Iconify API for the editor's icon picker. Start with the `lucide` collection for a consistent visual style and a limited licensing scope. The editor sends the search term and collection parameters. Store the selected identifier, such as `lucide:coffee`, with the project. A failed search or preview should leave the editor and its current selection usable.

## API contract

| Purpose | Request | Expected result |
| --- | --- | --- |
| Search icons | `GET /search?query=coffee&prefix=lucide&limit=32` | JSON containing an `icons` array of namespaced identifiers |
| Display an icon | `GET /lucide/coffee.svg` | SVG image for a validated identifier |

Base URL is `https://api.iconify.design`. Build search parameters with `URLSearchParams`. Trim the query and skip blank searches. Check the HTTP status and JSON shape before using results. Accept only identifiers matching the Lucide prefix and lowercase names containing letters, digits, or hyphens. Render previews as images using the validated names. Preserve the selected icon on failure and allow retry. Ignore stale results when a new search replaces the previous request.

`total` describes the number of returned items. When a page is full, the interface can offer to load more using `start`. For the MVP, begin with the first batch and refine the search from the picker.

## Live checks

Requests included `Origin: http://localhost:5173`. Every response below returned `Access-Control-Allow-Origin: *`.

| Case | Observed result |
| --- | --- |
| Search for `coffee` | HTTP 200, JSON with `lucide:coffee` |
| Search for an unmatched term | HTTP 200, JSON with an empty `icons` array |
| Request without `query` | HTTP 400 |
| Retrieve `lucide:coffee` | HTTP 200, `image/svg+xml` |

- [x] Verify the public HTTP responses and CORS header.
- [x] Review the collection metadata and upstream notices.
- [ ] Run search and image loading from the frontend browser origin once the frontend is available.
- [ ] Exercise loading, empty, error, retry, selection, and preview states in the editor.

## Licensing

Iconify's live collection metadata reports ISC for Lucide. The upstream license also identifies Feather-derived icons with MIT terms. Preserve the relevant upstream notices when bundling or redistributing copies of icons.

- [Iconify search API](https://github.com/iconify/website/blob/main/docs/api/search.md)
- [Iconify API queries](https://github.com/iconify/website/blob/main/docs/api/queries.md)
- [Lucide license and Feather notices](https://github.com/lucide-icons/lucide/blob/main/LICENSE)
- [UF-02 — Search and select an icon](04-user-flows.md#uf-02--search-and-select-an-icon)
