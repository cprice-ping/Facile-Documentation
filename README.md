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
- Bootstrap 5.3 (CDN) + a small custom stylesheet in `src/public/`

## Deployment

This site automatically deploys to GitHub Pages via GitHub Actions when changes are pushed to the `main` branch.
