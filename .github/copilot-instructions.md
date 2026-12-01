# Copilot instructions — Facile-Documentation

Static documentation site for Project Facile (Ping Identity CIAM demos). Eleventy 3.x,
no client framework, deployed to GitHub Pages under the path prefix
`/Facile-Documentation/` — locally and in production alike.

## Commands

- `npm start` — dev server at `http://localhost:8080/Facile-Documentation/` (same path
  as prod). Search is unavailable in dev; pages degrade to nav-only. This is expected.
- `npm run build` — the real build: Eleventy → `build/`, then Pagefind indexes `build/`.
  A clean build is the acceptance test for every change.
- Node ≥ 18 (CI uses 22); use `npm ci` for reproducible installs.

## Repo layout

- `src/**/*.md` — all content. One Markdown file = one page.
- `src/_includes/layouts/` — `facile-base.njk` (head + header chrome), `facile.njk`
  (two-lane docs layout + search loader), `facile-release-list.njk` (dated list of a
  tag's collection).
- `src/_data/site.json` — site metadata, rendered by `src/_includes/partials/head.njk`.
- `src/public/` — copied **verbatim** to production at `/public/...`. Everything here
  is public.
- `.eleventy.js` — config: `pathPrefix`, plugins, filters.
- `DESIGN.md` — design-system contract. `PRODUCT.md` — audience/product contract.
- `.github/workflows/deploy-to-ghpages.yml` — push to `main` builds **and deploys**
  (via the `gh-pages` branch); pull requests get build checks only.

## Adding a page

1. Create `src/<section>/page-name.md`.
2. Front matter:
   ```yaml
   ---
   title: Human Title
   eleventyNavigation:
     key: Sidebar Label
   ---
   ```
3. Inside a section directory (`tools/`, `deployment/`, `reference/architecture/`,
   `reference/integration/pingone/`, `use-cases/*`) the directory's `*.11tydata.json`
   already sets the layout and nav `parent` — don't redeclare them. Set `parent`
   yourself only for pages outside those directories.
4. `key` must be unique among siblings; `parent` must **exactly** match another page's
   `key`, case-sensitive. A mismatch does not error — the page just silently vanishes
   from the sidebar. Verify in the dev server.
5. Use `order:` (integer) only when placement matters; most pages omit it.
6. The sidebar is generated entirely from `eleventyNavigation` front matter. If you
   rename a page's `key`, update every child that references it as `parent`.

## Links and URLs

- Link to other **pages** with relative Markdown paths ending in `.md`
  (`./deployment/auto.md`, `../../tools/deployer.md`) — `InputPathToUrlTransformPlugin`
  converts them to permalinks. A broken relative link surfaces in the build output;
  treat it as blocking.
- Reference **assets** with root-absolute paths (`/public/facile-docs.css`) —
  `HtmlBasePlugin` prefixes them at render time.
- Never hardcode `/Facile-Documentation/` in content links. Both plugins exist so
  you never need the prefix in source.
- All URLs carry the `/Facile-Documentation/` prefix forever. Do not propose removing
  it or adding a custom domain/CNAME — both were considered and deliberately rejected.

## Release notes

- Add entries as `src/reference/release-notes/<chart|repo|postman>/YYYY-MM-DD.md`.
- The filename date **is** the display/sort date (Eleventy parses it from the path).
  Never rename away from `YYYY-MM-DD.md`.
- Front matter: `title` (e.g. `Chart - 0.3.4`) and `tags:` matching the directory.
  Release notes are not sidebar items — the three list pages
  (`release-chart.md`, `release-repo.md`, `release-postman.md`) render their tag's
  collection automatically, oldest-first. No registration step.

## Styling (Andon Board design system)

- All styles live in `src/public/facile-docs.css` as CSS custom properties. There is
  no CSS framework — do not add one.
- Token traps:
  - `--green` (`#e8114b`) is Ping **crimson**, not green — the Andon Board "go" color.
    Use it for brand/active/link.
  - `--red` (`#c23b2e`) is vermilion — faults/errors only, never brand or decoration.
  - `--amber` is the only warning accent.
- Use existing tokens for any new color/spacing/radius; never inline hex values.
- `DESIGN.md` is the source of truth and is shared with the sibling Facile repos
  (Deployer, Apps) — keep visual changes in sync with the family.
  `.impeccable/config.json` records the only approved deviations; don't edit it or
  `DESIGN.md` casually.

## Do not

- Don't commit `build/`, `node_modules/`, or `.DS_Store`. `build/` is gitignored but a
  stale local copy may exist — never edit it.
- Don't add client-side frameworks, npm packages, or extra CDN scripts. The only
  browser JS is the Pagefind loader in `facile.njk`; new dependencies need a reason
  recorded in the PR.
- Don't put secrets or anything non-public in `src/public/` — it ships verbatim to the
  live site. (The DaVinci flow JSON there is intentional and public.)
- Don't edit the factory-bar chrome in `facile-base.njk` or the layout grid unless the
  task is explicitly a design change.
- Don't bump the Eleventy major version or change `pathPrefix` as a side effect.

## Verify before finishing

1. `npm run build` completes with zero errors; read any warnings (broken relative
   links show up here).
2. `npm start` and confirm: the new/changed page appears in the sidebar under the
   intended parent; links and images resolve; the `/Facile-Documentation/` prefix is
   intact everywhere.
3. If styles changed: re-check the page at phone width (~360px) and with
   `prefers-reduced-motion` if you added any animation.
