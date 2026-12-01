# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Ping Identity Solutions Engineers (SEs) piloting and demoing Facile — comfortable with Kubernetes, Ping consoles, and dense technical reference material. They arrive mid-task (deploying, demoing, or configuring a use case) and need to find a specific procedure or parameter quickly.

## Product Purpose

Documentation site for Project Facile: a complete CIAM reference configuration using Ping Identity software (PingFederate, PingOne, DaVinci, PingAuthorize, PingID) deployed via DevOps tooling (Docker, Helm, Kubernetes). Success: an SE finds the deployment steps, tool link, or use-case walkthrough they need and gets back to work.

## Positioning

The written companion to the Facile family — the same "complete CIAM config, one command away" claim as the Deployer and Apps repos, expressed here as guides rather than software.

## Operating Context

Read alongside the live family tools: the Deployer (facile.pingidentity.cloud), the Apps hub, and the Helm chart repo. Pages reference release names (`{releaseName}`), real environments, and Glitch-hosted widgets. Hosted on GitHub Pages at cprice-ping.github.io/Facile-Documentation/.

## Capabilities and Constraints

- Eleventy 3 static site; markdown content in `src/`, Nunjucks layouts, GH Pages deploy via Actions.
- `pathPrefix: /Facile-Documentation/` — every URL must survive the subdirectory hosting.
- Navigation is `eleventyNavigation` front matter driven; sidebar is the primary wayfinding.
- Content includes tables, fenced code blocks (bash/yaml/ognl/json), inline HTML (details, downloads, images), and downloaded assets (flow JSON).

## Brand Commitments

- Ping Identity brand: crimson #e8114b family; PingFacile logo asset exists.
- Family visual world: "The Andon Board" (see DESIGN.md) — this repo matches ../Facile-Apps and the Facile Deployer. User-locked 2026-12-01: full reskin onto the Andon Board world, F-badge factory bar header, docs audience = Ping SEs.
