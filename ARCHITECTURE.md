# Architecture

For the engineering team supporting and maintaining this repository. It explains what
this repo is, how it builds and deploys, and where everything lives.

The **product** (Project Facile) is a separate multi-repo system. Its architecture is
documented in this site itself — [`src/reference/architecture/`](src/reference/architecture.md)
— and the in-site [Maintainer Guide](src/reference/architecture/maintainer-guide.md)
covers operating the product. This file is about **the docs site only**.

## What this repo is

A fully static documentation site for Project Facile, built with **Eleventy 3.x** and
published to **GitHub Pages** at
`https://cprice-ping.github.io/Facile-Documentation/`.

- No client framework. The only browser JavaScript is a ~50-line Pagefind search
  loader inlined in the `facile.njk` layout.
- No server. The output is plain files served from a `gh-pages` branch.
- Content is Markdown in `src/`; presentation is three Nunjucks layouts plus one
  hand-written stylesheet.
- No custom domain. The site lives under the GitHub Pages project subdirectory, and
  the config is built around that. A custom domain was tried before and deliberately
  removed — do not reintroduce a `CNAME` or change the `pathPrefix` to `/`.

## The Facile family (context)

This repo documents the other seven; it builds none of them.

| Piece | Repo | Role |
| --- | --- | --- |
| Deployer | `cprice-ping/Facile-Deployer-Container` | Web tool that drives deployments (`facile.pingidentity.cloud`) |
| Helm chart | `cprice-ping/helm-charts` | The `ping-facile` chart |
| Server profiles | `cprice-ping/Project-Facile` | Product configuration pulled at container start |
| Deploy automation | `cprice-ping/Sample-CIAM-Deployment` *(private)* | GH Actions running `helm install/uninstall` |
| PingConfigurator | `cprice-ping/PingConfigurator` | Postman collections runner |
| Deployed apps | `cprice-ping/Facile-Apps` | Apps running *inside* each release |
| Shared apps | `cprice-ping/Facile-Apps-Hosted` | Multi-tenant SPA host |
| **Docs (this repo)** | `cprice-ping/Facile-Documentation` | This site |

## Stack

| Concern | Choice | Lives in |
| --- | --- | --- |
| Static site generator | Eleventy 3.x (Node ≥ 18; CI uses 22) | `.eleventy.js`, `package.json` |
| Templating | Nunjucks | `src/_includes/layouts/` |
| Sidebar navigation | `@11ty/eleventy-navigation` | front matter on every page, rendered in `facile.njk` |
| Path-prefix URL rewriting | `HtmlBasePlugin` (built-in) | `.eleventy.js` |
| Markdown-link resolution | `InputPathToUrlTransformPlugin` (built-in) | `.eleventy.js` |
| Syntax highlighting | `@11ty/eleventy-plugin-syntaxhighlight` | `.eleventy.js` |
| Search | Pagefind (post-build binary, not an Eleventy plugin) | `package.json` build script + loader in `facile.njk` |
| Date formatting | `luxon` via the `htmlDateString` filter | `.eleventy.js` |
| Styling | Hand-written CSS, no framework | `src/public/facile-docs.css` |
| Site metadata | Static JSON data file | `src/_data/site.json` → `src/_includes/partials/head.njk` |

## Source tree

```
├── .eleventy.js                 # config: pathPrefix, plugins, filters, dir map
├── .github/workflows/
│   └── deploy-to-ghpages.yml    # CI: build on PR, build+deploy on push to main
├── DESIGN.md                    # design-system contract ("Andon Board" world)
├── PRODUCT.md                   # product/audience contract (who these docs serve)
├── .impeccable/config.json      # design-detector state incl. two approved style exceptions
└── src/
    ├── _data/site.json          # site-wide metadata (title, url, author, favicon, og)
    ├── _includes/
    │   ├── layouts/
    │   │   ├── facile-base.njk          # <head> + factory-bar header (site chrome)
    │   │   ├── facile.njk               # docs layout: nav lane + content + search
    │   │   └── facile-release-list.njk  # renders a tag's collection as a dated list
    │   └── partials/head.njk            # meta, Open Graph, canonical, fonts, stylesheet
    ├── public/                  # copied verbatim to /public in the built site
    │   ├── facile-docs.css      # the entire design system (CSS custom properties)
    │   ├── *.png                # logo, architecture diagram, screenshots
    │   └── FacileIssueInternalAccessCred.json  # DaVinci flow export users download
    ├── 404.md                   # permalink: 404.html
    ├── index.md
    ├── deployment/              # "Deployment" section (+ deployment.11tydata.json)
    ├── reference/
    │   ├── architecture/        # product architecture + maintainer guide
    │   ├── integration/pingone/
    │   └── release-notes/{chart,repo,postman}/YYYY-MM-DD.md
    ├── tools/                   # "Tools" section (+ tools.11tydata.json)
    └── use-cases/{access,authn,neo}/
```

## Build & deploy pipeline

```
src/*.md + layouts + _data + public/
        │  npm run build
        ▼
eleventy ──► build/              site HTML + public/ passthrough
        │  pagefind --site build
        ▼
build/pagefind/                  search index, generated LAST
        │  push to main
        ▼
GitHub Actions (deploy-to-ghpages.yml)
  ├─ npm ci && npm run build     (runs on PRs too — build check only)
  └─ peaceiris/actions-gh-pages@v4
       publishes ./build to the gh-pages branch → GitHub Pages
```

Details that matter:

- Workflow: `.github/workflows/deploy-to-ghpages.yml`. It triggers on push to `main`
  (builds **and deploys**) and on `pull_request` (build check only — the deploy step is
  gated with `if: github.ref == 'refs/heads/main'`).
- Deployment target is the `gh-pages` branch, not a workflow artifact. The repo's
  Pages settings must keep serving from that branch.
- `permissions: contents: write` plus a per-ref `concurrency` group, so a superseded
  deploy is cancelled rather than queued behind a stale one.
- Deploys use the built-in `GITHUB_TOKEN` — there are no secrets to rotate for this repo.
- Local dev (`npm start`) serves at `http://localhost:8080/Facile-Documentation/` — the
  same path as production, so URLs behave identically. The Pagefind index does not
  exist in dev; pages degrade to nav-only by design.

## URL model

GitHub Pages serves the site under the project prefix `/Facile-Documentation/`
(`.eleventy.js` `pathPrefix`). Three mechanisms keep that invisible to authors:

1. `pathPrefix` is used for both dev server and builds, so dev and prod URLs match.
2. `HtmlBasePlugin` rewrites root-absolute URLs (`/public/...`) in rendered HTML so
   assets resolve under the prefix.
3. `InputPathToUrlTransformPlugin` rewrites relative Markdown links written as `.md`
   paths (`./deployment/auto.md`) into final permalinks.

Authoring rule: link **pages** with relative `.md` paths; reference **assets** in
`src/public/` with root-absolute paths (`/public/foo.png`). Never hardcode
`/Facile-Documentation/` in content.

## Content model

### Pages and front matter

One Markdown file in `src/` is one page. Front matter keys in use:

- `title` — page title and sidebar/browser title.
- `layout` — usually omitted: section directories provide it.
- `eleventyNavigation` — `key`, optional `parent`, optional `order`. This is the whole
  nav system; there is no separate nav file.
- `tags` — only on release notes (`chart`, `repo`, `postman`); these form the
  collections the release lists render.
- `permalink`, `eleventyExcludeFromCollections` — 404 page only.

### Directory data (`*.11tydata.json`)

Each section directory has an `11tydata.json` that sets `layout: layouts/facile.njk`
and the `eleventyNavigation.parent` for everything beneath it. Child pages therefore
declare only `title` and `key`. Section landing pages (e.g. `reference/architecture.md`)
declare their own `key`/`parent`/`order` because they *are* the nav node their children
attach to. `reference/release-notes/release-notes.11tydata.json` is the exception —
it sets only the layout, since release notes are not sidebar items.

### Navigation — the orphan rule

The sidebar is generated from `collections.all | eleventyNavigation`. A page appears in
the tree **only if** its `parent` string exactly matches some other page's `key`
(case-sensitive). A typo does not fail the build — the page builds, serves, and
silently vanishes from the sidebar. Always check the nav after adding or renaming a
page, and update children when renaming a `key`.

### Release notes

- Add entries as `src/reference/release-notes/<chart|repo|postman>/YYYY-MM-DD.md`.
- The **filename date is the display and sort date**. Eleventy parses `YYYY-MM-DD`
  from the path (`Template.getMappedDate` filename regex), so dates are correct even
  though CI checkouts don't preserve file birthtimes. Front-matter dates are not needed
  and filenames must keep the `YYYY-MM-DD.md` form.
- Front matter: a human `title` (e.g. `Chart - 0.3.4`) and `tags: <type>`.
- The three list pages (`release-chart.md`, `release-repo.md`, `release-postman.md`)
  use the `facile-release-list.njk` layout with a `releaseCollection` value naming the
  tag; entries render automatically, oldest-first. No registration step.

## Design system

The site uses the family's **"Andon Board"** design world: warm paper ground, ink,
Ping crimson as the single committed color, IBM Plex Mono for anything "the machine
reports". `DESIGN.md` is the contract (token values + rules); `src/public/facile-docs.css`
implements it with CSS custom properties in `:root`. Fonts are Archivo and IBM Plex
Mono, loaded from Google Fonts in `partials/head.njk`.

- `--green` is **crimson** (`#e8114b`), not green — the andon "go" lamp. Use for
  brand/active/link. There is no true green in the palette.
- `--red` is vermilion (`#c23b2e`) — faults and errors **only**, never brand or
  decoration. `--amber` is the one warning accent.
- `PRODUCT.md` records who the docs serve (Ping SEs mid-task) and drives content tone.
- `.impeccable/config.json` records the only two approved style deviations (crimson
  top rail on lane cards; crimson left-rail blockquotes), each with rationale and date.
- The design system is shared with the sibling Facile repos (Deployer, Apps). Visual
  changes here should propagate to the family, not fork it.

## Search (Pagefind)

- `npm run build` runs `pagefind --site build` **after** Eleventy, generating
  `build/pagefind/` from the built HTML. Page `title` front matter becomes the hit title.
- The docs layout loads Pagefind lazily from the site root (passed through a
  `data-pagefind-src` attribute and the `url` filter, so it resolves under the prefix
  both locally and in prod).
- In dev the index doesn't exist; the loader catches the import failure and the page
  falls back to nav-only. Missing search in `npm start` is expected, not a bug.

## Gotchas

1. **`--green` is crimson.** See the design-system section. Anyone "fixing" the
   mismatched variable name will redden the whole site.
2. **`build/` is gitignored but a stale local copy may sit in the working tree.**
   Never edit it; it's pure output and regenerated on every build.
3. **Nav orphans are silent.** `parent` must exactly match a `key` or the page drops
   off the sidebar without any build error (see the orphan rule above).
4. **Release-note dates come from filenames**, not front matter or the filesystem.
   Renaming a note away from `YYYY-MM-DD.md` breaks its date.
5. **`src/public/` ships verbatim to production.** The 3,865-line
   `FacileIssueInternalAccessCred.json` there is a DaVinci flow export (live
   environment IDs, no secrets) that users download for the Neo credentials demo —
   it is intentionally public. Review anything else before dropping it in.
6. **Older pages use `\` as a prose separator** ("Automatic \ Bespoke"). That's legacy
   style; write normal punctuation in new content and don't propagate the backslashes.
7. **Don't "modernize away" the path prefix or add a CNAME.** The subdirectory
   deployment is deliberate and a prior custom domain was deliberately removed.
8. **Keep CI's Node (22) as the tested floor.** `engines` is `>=18`; don't raise
   `engines` above what CI actually builds with.

## When something breaks

| Symptom | Check |
| --- | --- |
| Pages deploy but CSS/images 404 | Root-absolute URL written in a place the plugins don't rewrite; confirm `pathPrefix` and that assets are under `src/public/` |
| Page missing from the sidebar | `eleventyNavigation.parent` vs some page's `key` — exact string match required |
| Search absent in production | The deploy must run the full `npm run build` (which runs Pagefind); confirm `build/pagefind/` exists in the published output |
| Search absent locally | Expected — dev builds no index |
| Link shows as `.md` or 404s | Relative page links must end in `.md` (transform plugin) or be valid root-absolute URLs |
| Deploy succeeded but site stale | `gh-pages` branch updated? Repo Pages settings still serving from `gh-pages`? |
| Site deploys broken | Check the Actions run for `npm run build` failures — PRs get the same build, so CI on the PR should have caught it |
