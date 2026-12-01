---
title: Shared Apps
eleventyNavigation:
  key: Shared Apps
  order: 7
---

**Repo:** [Facile-Apps-Hosted](https://github.com/cprice-ping/Facile-Apps-Hosted) - the multi-tenant host for the use-case applications. One deployment serves every release.

## What runs there

The SPAs used by the [Use Cases](../../use-cases.md) - each release's ingress routes to this shared host, and the apps talk to that release's stack:

| App | Path | Purpose |
| --- | --- | --- |
| Basic SPA | `/spa` | PingAccess-handled authN, sessions, and secret storage for API calls |
| Consent Management | `/consent-mgmt` | PD Consent API - stores user intents (PingAccess injects the session token) |
| Consent Enforcement | `/consent-enforce` | PingAuthorize enforcing the Consent records, PF Widget logon |
| Utile | `/utile` | PingDirectory data management without shelling into containers |
| PF AuthN Widget | `/widget` | The Authentication API JS Widget demo (source: [pingidentity/pf-authn-js-widget](https://github.com/pingidentity/pf-authn-js-widget)) |
| ZeroTrust | `/zerotrust` | PF Agentless integration calling Opswat for device ID |

## How it's different from the Deployed Apps

| | Shared Apps (this repo) | [Deployed Apps](deployed-apps.md) |
| --- | --- | --- |
| Scope | One host for **all** releases | One pod **per** release |
| Release-aware? | No - talks to whatever release's hostname you load it from | Yes - `RELEASENAME` env var set by the chart |
| Deployed by | Standalone (its own container/namespace) | The `ping-facile` chart |
| Access | Shared URLs | `{releaseName}.ping-devops.com` paths |

## Running it

Node.js app - `npm install && npm start`, or build the Dockerfile (`node:lts-alpine`). Configuration comes from `.env` (copy `.env.example`).
