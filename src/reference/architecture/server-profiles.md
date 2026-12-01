---
title: Server Profiles
eleventyNavigation:
  key: Server Profiles
  order: 4
---

The [Project-Facile](https://github.com/cprice-ping/Project-Facile) repo holds the Server Profiles - the on-disk configuration each Ping product container loads at startup.

* Repo: https://github.com/cprice-ping/Project-Facile
* One directory per product: `pingdirectory`, `pingfederate`, `pingaccess`, `pingauthorize`, `pingauthorizepap`, `pingcentral`, `pingdelegator`
* Plus `deployment/` (k8s YAML used by older deployment paths) and `hooks/`
* This is where new Integration Kits are injected into the deployment

## How they're consumed

The [Helm Chart](helm-chart.md) injects three environment variables into each product container (via the `ping-devops` subchart's server-profile mechanism):

```yaml
SERVER_PROFILE_URL: https://github.com/cprice-ping/Project-Facile.git
SERVER_PROFILE_PATH: pingdirectory
SERVER_PROFILE_BRANCH: main
```

At startup the container clones the profile and layers it over the product's default image configuration. **Branch is `main`** - a commit to `main` changes what every *new* container loads on its next start. Existing running containers don't reload automatically; a `helm rollout restart` (or pod delete) picks it up.

## Adding Integration Kits
Generally, PingFed IKs get updated throughout the year - newer versions can be added into Facile deployements:
* Download latest IK from Ping Downloads
* Add IK files to correct folder (you can merge the `server` folder into here)
* Remove older versions (PF will load the **old** version)
* [Optional] Add a Remove command in `pingfederate/hooks/50-before-post-start.sh`. PingFed bundles at-point-of-release IKs that you need to delete

## Profiles vs. Collections

Two configuration mechanisms coexist, and it's worth knowing which one owns what:

| | Server Profiles | Postman Collections |
| --- | --- | --- |
| When | Container startup | Post-install (once) |
| Where | Project-Facile repo | Postman Cloud |
| Owns | Product config that must exist before boot: data stores, adapters | Everything wired *through* APIs: PingOne env setup, connections, OAuth clients, risk policies, use-case config |
| Idempotent? | Yes - same files every boot | Mostly - collections are written to be re-runnable |

If a change you need is a *file* the product reads (server roles, log settings, persistent config), it's a Server Profile change. If it's an *API call* (anything you'd click in a console), it belongs in a collection.
