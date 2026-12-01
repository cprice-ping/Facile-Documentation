# Purpose

This is the documentation site for Project Facile - providing comprehensive guides, references, and resources for deploying and using PingIdentity CIAM solutions.

## Project 'Facile'

1. Signup for My Ping
2. Go to [facile.pingidentity.cloud](https://facile.pingidentity.cloud)
3. You're done! How about that?

## Made By

Chris Price - cprice@pingidentity.com

## Contributors

* Arnaud Lacour - arno@pingidentity.com
* Samir Gandhi - samirgandhi@pingidentity.com

## Live Documentation

Visit the live documentation at: [https://cprice-ping.github.io/Facile-Documentation/](https://cprice-ping.github.io/Facile-Documentation/)

## Local Development

### Prerequisites

- Node.js 18+ (22 recommended)
- npm

### Setup and Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The site is served at `http://localhost:8080/Facile-Documentation/` — the same path prefix as production, so all URLs behave identically.

### Build for Production

```bash
npm run build
```

The built site will be in the `build/` directory. The GitHub Pages path prefix is set in `.eleventy.js` (`pathPrefix`), so a single build works everywhere.

## Stack

- [Eleventy 3.x](https://www.11ty.dev/) with Nunjucks layouts
- `@11ty/eleventy-navigation` for the sidebar nav
- `HtmlBasePlugin` (built-in) rewrites root-absolute URLs with the `pathPrefix`
- Site metadata comes from `src/_data/site.json`, rendered by `src/_includes/partials/head.njk`
- `InputPathToUrlTransformPlugin` rewrites relative Markdown links (`foo.md`) to final permalinks
- No CSS framework — a hand-written "Andon Board" stylesheet in `src/public/facile-docs.css`; the design contract is [DESIGN.md](DESIGN.md) (fonts: Archivo + IBM Plex Mono via Google Fonts)
- [Pagefind](https://pagefind.app/) search — the index is generated after the build (`pagefind --site build`); the dev server runs without it and pages fall back to nav-only

## Deployment

This site automatically deploys to GitHub Pages via GitHub Actions when changes are pushed to the `main` branch (pull requests get build checks only). The workflow lives at `.github/workflows/deploy-to-ghpages.yml`.

## Maintainer docs

- [ARCHITECTURE.md](ARCHITECTURE.md) — how this repo is structured, built, and deployed
- [`.github/copilot-instructions.md`](.github/copilot-instructions.md) — conventions for AI-assisted edits
- Product-side docs (the other Facile repos) start at `src/reference/architecture/maintainer-guide.md` in this repo
