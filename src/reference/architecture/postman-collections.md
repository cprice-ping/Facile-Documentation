---
title: Postman Collections
eleventyNavigation:
  key: Postman
  order: 5
---

Everything Facile configures through APIs lives in Postman collections, run by [PingConfigurator](pingconfigurator.md) via Newman.

* Workspace: Postman Cloud - the collections referenced by the chart are in the `1239082` workspace
* Runner: [PingConfigurator](https://github.com/cprice-ping/PingConfigurator) - a small Node.js app that runs collections in sequence against `postman_vars.json`

## The two consumers

**1. The chart's post-install Job** - the [Helm Chart](helm-chart.md) builds a `postman_vars.json` ConfigMap (release name, passwords, service URLs, ports) and runs `pricecs/pingconfigurator:latest` with the enabled collections:

* Capability collections (from `capabilities.*`)
* Use-case collections (from `collections.useCases.*`)
* The Risk Dashboard collection

**2. The Deployer** - runs its own collections (Initialize, AdminSSO, Deploy, Cleanup) against the PingOne Admin API before \ around the chart deployment. These are referenced in the Deployer's environment config, not the chart.

## Order matters

The chart assembles the `COLLECTIONS` env var as **capabilities → use cases → risk dashboard**. The pingconfig job assumes a bare-metal stack and builds up from nothing - that's why [reusing a release name requires deleting the PVCs](../../deployment/bespoke.md).

## Maintaining collections

* Collections live in Postman Cloud - the chart references them by URL with a collection-scoped `PMAT-` access key
* Rotate \ create keys in Postman: collection scope **only** (these URLs ship in the published chart)
* The [release notes](../release-notes.md) in this site track collection changes per release
* To test a collection change without a full redeploy: `kubectl delete job {releaseName}-pingconfig && helm upgrade {releaseName} ...` re-runs the job
