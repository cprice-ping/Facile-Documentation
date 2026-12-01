---
title: Helm Chart
eleventyNavigation:
  key: Helm Chart
  order: 3
---

The `ping-facile` chart deploys the full Ping software stack into a namespace, wired for Facile.

* Repo: https://github.com/cprice-ping/helm-charts
* Chart repo (for `helm install`): https://cprice-ping.github.io/helm-charts
* Published as GitHub Pages from the `main` branch root (packaged `.tgz` files + `index.yaml` are committed at repo root)

## Structure

* `charts/facile/` - the chart
* It wraps the [`ping-devops`](https://helm.pingidentity.com) chart (currently `0.17.2`) as a subchart - all Ping product deployments, services, and ingress come from there
* `charts/facile/templates/` - the Facile-specific additions:

| Template | What it adds |
| --- | --- |
| `configmap-postman.yaml` | `postman_vars.json` - the environment the collections run against (built from release values) |
| `job-pingconfig.yaml` | Post-install Job running [PingConfigurator](pingconfigurator.md) with the enabled collections |
| `deployment-facile-apps.yaml` | The [Deployed Apps](deployed-apps.md) pod (`pricecs/facile-apps:latest`) |
| `rbac-facile-apps.yaml` | Read-only `pods get/list` + `pods/log get` Role for the Apps pod's log viewer |
| `deployment-p1gateway-ldap.yaml` | PingOne LDAP Gateway pod |
| `ingress-clients.yaml` | Front-channel ingress - `/{releaseName}.ping-devops.com` routing to PF \ PA \ services |
| `configmap-cimd.yaml` | Client Metadata Document for the Agentic use case |

## Key values

* `usePingConfig.enabled` - `true` (default) configures from bare metal via collections; set `false` to deploy with [Server Profiles](server-profiles.md) only
* `capabilities.*` - which products deploy (accessManager, risk, verify, davinci, pingcentral...)
* `collections.useCases.*` - which use-case collections run post-install (each entry is a Postman collection URL)
* `global.envs.PING_IDENTITY_PASSWORD` - the global admin password (default `2FederateM0re`)
* `global.envs.DOMAIN_NAME` - default `ping-devops.com`; hostnames become `{releaseName}.{DOMAIN_NAME}`

**Note:** The Postman collection URLs in `collections.*` embed `PMAT-` access keys. These must be **collection-scoped** keys - the values file ships in the published chart package, so anything broader leaks.

## Publishing a chart version

1. Update the `ping-devops` version under `dependencies` to the current release
2. Match the `appVersion` to the `ping-devops` version
3. Bump `version` in `charts/facile/Chart.yaml` (keep the changelog comment going - it's the release history)
4. Package and publish from the repo root:

```bash
helm dependency update charts/facile
helm package charts/facile
helm repo index . --url https://cprice-ping.github.io/helm-charts
git add *.tgz index.yaml charts/ && git commit -m "Chart x.y.z - <what changed>" && git push
```

The GitHub Action in the [GH Actions repo](gh-actions.md) always pulls `--repo https://cprice-ping.github.io/helm-charts ping-facile`, so a push to `main` makes the new version immediately deployable.
