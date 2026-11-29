# Wio Web

The Wio learning website uses React and Vite, with a small cached Vercel function
for the GitHub release feed. The bilingual documentation describes the target
Wio v1 contract; development asterisks explicitly mark absent/partial features.
This is not a v1 release announcement. Current std sources follow the published
`0.20.8` baseline. Downloads follow actual published stable releases.

## What the site does

- Offers complete, searchable Wio recipes and a multi-module Pulse project.
- Bundles 38 English/Turkish topic pairs from a pinned documentation commit.
- Describes all 60 current std modules and 3,858 source declarations, with actual
  types, parameters/defaults, returns, behavior, examples, native symbols and access.
- Preserves real Option/Try compatibility signatures until the std migration lands.
- Provides an explained development marker rather than silently claiming full parity.
- Reads release assets automatically, with older downloads and pagination; keeps
  user-facing change notes reserved for the post-v1 baseline.
- Switches the full interface, guides and API prose between reviewed English and
  Turkish without sending visitor text to a translation provider.
- Recommends only a compatible platform/architecture installer or portable archive.
- Supports keyboard navigation, command search, responsive layouts, and reduced motion.

## Source of truth

The documentation source of truth remains in the main Wio repository:

- `README.md`
- `docs/`

`src/reference-data.js` is generated from Wio's `docs/reference/catalog.json`.
`documentationRef` pins the merged documentation commit; `documentedWioVersion`
independently pins current std signatures/sources. `scripts/sync-content.mjs`
bundles both languages, std reference JSON and release data into ignored
`public/content/` before production builds. Std source digests are verified
against the released std. Documents have a commit-pinned raw fallback.

To update the reference, regenerate it in the compiler repository, run its
focused documentation checks, merge it, update `documentationRef`, and run
`node scripts/prepare-reference.mjs WIO_SOURCE_ROOT`. `WIO_DOCS_ROOT` optionally
uses an explicit local source during development; production builds use the pin.
Old path aliases and canonical heading IDs preserve navigation across locale
switches. Internal plans and engineering snapshots are not competing public docs.

Reviewed translations live with each chapter/API record and in
`src/translations.js`. Code and technical identities are not translated. The UI
audit fails on unreviewed static text; adding content requires both languages.

The new geometric W logo is preserved as `public/wio-logo.png`. CSS crops only
its display viewport; the supplied image is not modified.

## Local development

```powershell
npm ci
npm run sync-content
npm run dev
```

## Production build

```powershell
npm run build
```

The build runs the content sync, version/catalog checks, Node tests, and Vite.
The static output is `dist/`. On Vercel, `api/releases.js` supplies the live feed.
On static hosting or the Vite dev server, the deployment snapshot remains usable.

## Example validation

With a released Wio toolchain on PATH (or `WIO_EXECUTABLE` set):

```sh
npm run test:examples
npm run test:examples -- --run
npm run test:examples -- --run-examples
```

The first command checks every recipe and the Pulse project. `--run` also runs
Pulse on native and VM backends. `--run-examples` runs the individual recipes
with the default native backend and compares declared expected outputs.
Generated fixtures stay in ignored `.example-validation/` and can be removed
after validation; no compiler/runtime source is modified.

## Vercel deployment

The reference catalog is generated from the pinned Wio documentation catalog.
`node scripts/prepare-reference.mjs WIO_SOURCE_ROOT` updates only this site's
metadata. Use `--write-redirects` explicitly only when maintaining the core
repository's redirect manifest as well. Normal publication must not mutate an
otherwise frozen compiler checkout.

Retain the existing Wio Vercel project and its production alias.

Recommended settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

Because documentation selection uses hash-based navigation (`#docs/...`), the site does not need custom rewrite rules just to support deep document links.

## Release downloads

The client first requests `/api/releases`. The function caches public GitHub
responses for five minutes at the edge and supports bounded archive pagination.
No GitHub token is shipped to visitors. If the service fails, the client tries
the deployment snapshot, then GitHub directly. Snapshot use is labeled.

Asset links use GitHub's `browser_download_url` directly. The website does not
fetch installer bytes through CORS or proxy large binaries. VSIX files,
checksums, scripts, and foreign-platform packages cannot become the recommended
toolchain download. Missing platform/architecture packages show source-build
guidance and a working GitHub release link instead.

## Interaction design

The graphite/stone palette follows the supplied W mark. Editorial type, numbered
code scenes, hover/focus navigation previews, a compact sticky header, and
scroll-stacked explanation panels adapt the supplied design references to a
code-first learning site. Mobile layouts avoid stacked overlap. Motion respects
`prefers-reduced-motion`; scrolling is never hijacked and content has no preloader.
