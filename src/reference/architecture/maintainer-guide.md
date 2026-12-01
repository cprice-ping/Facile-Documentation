---
title: Maintainer Guide
eleventyNavigation:
  key: Maintainer Guide
  order: 10
---

"Where do I even start" page - the rest of [Reference](../../reference.md) explains the pieces; this one explains keeping them alive.

## The mental model

**Deployer** writes Helm values -->  **GitHub Actions** runs Helm --> the chart deploys Ping products with **Server Profiles** -->  Postman collections configure everything through APIs.

When something breaks, find which stage broke:

| Symptom | Suspect |
| --- | --- |
| Deploy button spins forever, no branch appears | Deployer → GitHub (token expired, repo moved) |
| Branch appears, Action fails at helm step | [GH Actions](gh-actions.md) (kubeconfig expired, chart unreachable) |
| Pods CrashLoop / ImagePullBackOff | Product images, DevOps keys, or PVC reuse ([Bespoke cleanup](../../deployment/bespoke.md)) |
| Stack up but nothing configured | [pingconfig](pingconfigurator.md) job - `kubectl logs job/{release}-pingconfig` |
| PingOne env half-created | Deployer's Initialize \ AdminSSO collections (PingOne Worker credentials) |
| Apps broken but stack fine | [Deployed Apps](deployed-apps.md) or [Shared Apps](shared-apps.md) image |

## The repos, in handover order

1. [helm-charts](helm-chart.md) - the chart is the contract; everything else serves it
2. [Project-Facile](server-profiles.md) - product config files
3. [Sample-CIAM-Deployment](gh-actions.md) *(private)* - deploy automation; needs its secrets maintained
4. [Facile-Deployer-Container](deployer.md) - the tool; runs at https://facile.pingidentity.cloud
5. [PingConfigurator](pingconfigurator.md) - collections runner
6. [Facile-Apps](deployed-apps.md) - in-release apps
7. [Facile-Apps-Hosted](shared-apps.md) - shared SPA host
8. [Facile-Documentation](https://github.com/cprice-ping/Facile-Documentation) - this site; deploys on push to `main`

## Credentials \ secrets inventory

Where every secret lives, and what breaks when it expires:

| Secret | Lives in | Rotates? | Breaks |
| --- | --- | --- | --- |
| PingOne Worker (`client_id`/`secret`) | Deployer env | On request | PingOne env creation, Admin SSO |
| GitHub token (`ghToken`) | Deployer env | Never expires (fine-grained recommended) | Release branch commits |
| `KUBE_CONFIG_YAML` | Sample-CIAM-Deployment secret | Cluster-dependent | All deploys |
| `PING_IDENTITY_DEVOPS_USER`/`KEY` | Sample-CIAM-Deployment secret → `devops-secret` | Per agreement | Product image pulls |
| Postman `PMAT-` keys | `values.yaml` in chart | Hand-rotated | Collection downloads at deploy time |
| `2FederateM0re` | Chart default | Change in `values.yaml` | Everything admin |

**Note:** The Postman keys are the easy-to-miss one - they're embedded in `collections.*` URLs in the chart values. Collection-scoped only; see [Helm Chart](helm-chart.md).

## DNS \ hostnames

* `facile.pingidentity.cloud` - the Deployer (DNS → cluster ingress)
* `{releaseName}.ping-devops.com` - releases (wildcard DNS → nginx ingress)
* `decoder.pingidentity.cloud` - Decoder tool
* docs live at `cprice-ping.github.io/Facile-Documentation/`
* Chart default domain is `ping-devops.com` (`global.envs.DOMAIN_NAME`) - a Bespoke deployment into your own cluster wants this changed

## Routine operations

* **New chart version**: package + publish ([Helm Chart](helm-chart.md)); running releases upgrade on next `helm upgrade`, not automatically
* **New product images**: bump the tag in chart values or rely on `edge`; Server Profile changes only apply to *new* container starts
* **Re-run configuration**: delete the pingconfig job + `helm upgrade`
* **Tear down a release**: delete the branch (Automatic) or `helm uninstall` + PVCs + PingOne apps (Bespoke)
* **Docs**: push to `main` - GH Actions deploys this site
