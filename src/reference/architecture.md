---
layout: layouts/facile.njk
title: Architecture
eleventyNavigation:
  key: Architecture
  parent: Reference
  order: 1
---

Facile is a set of repos that work together to deploy, configure, and demo a complete Ping CIAM stack. Each repo owns one job; none of them works alone.

![Facile Architecture diagram showing PingIdentity software components and services integrated within a Kubernetes environment, displaying interconnected modules for CIAM configuration including identity management, access control, and deployment infrastructure](/public/facile-architecture.png)

## The pieces

| Piece | Repo | What it does |
| --- | --- | --- |
| Deployer | [Facile-Deployer-Container](https://github.com/cprice-ping/Facile-Deployer-Container) | The Andon Board web tool - drives the whole machine |
| Helm Chart | [helm-charts](https://github.com/cprice-ping/helm-charts) | The `ping-facile` chart - deploys the Ping software stack |
| Server Profiles | [Project-Facile](https://github.com/cprice-ping/Project-Facile) | Product configuration pulled at container start |
| Postman Collections | Postman Cloud (+ [PingConfigurator](https://github.com/cprice-ping/PingConfigurator)) | The API calls that wire everything together |
| GH Actions | [Sample-CIAM-Deployment](https://github.com/cprice-ping/Sample-CIAM-Deployment) *(private)* | Runs `helm install/uninstall` when the Deployer commits a release |
| Shared Apps | [Facile-Apps-Hosted](https://github.com/cprice-ping/Facile-Apps-Hosted) | Multi-tenant SPA host - the use-case apps + Dashboard |
| Deployed Apps | [Facile-Apps](https://github.com/cprice-ping/Facile-Apps) | Apps running *inside* each release - widget, Protect bot, log viewer |
| Docs | [Facile-Documentation](https://github.com/cprice-ping/Facile-Documentation) | This site |

## How a deployment flows

1. **You click Deploy** in the [Deployer](https://facile.pingidentity.cloud). It builds a `values.yaml` from your PingOne credentials and capability choices.
2. **The Deployer commits that `values.yaml`** to the private Sample-CIAM-Deployment repo as a new branch (one branch per release). This is done by the Deploy Postman collection running in Newman from the Deployer.
3. **The branch push triggers a GitHub Action**, which runs `helm upgrade --install` of the `ping-facile` chart from `https://cprice-ping.github.io/helm-charts` into a Kubernetes namespace named after the branch. (Bespoke deployments skip all this - you run the same `helm install` yourself.)
4. **The chart deploys the Ping products** (via the `ping-devops` chart) and injects the [Server Profiles](https://github.com/cprice-ping/Project-Facile) - each product container pulls its configuration from the Project-Facile repo at startup.
5. **A post-install Job runs PingConfigurator**, which executes the Postman collections in sequence against the new stack - creating the PingOne environment, wiring PF \ PA \ PAZ, and configuring every use case.
6. **The release is live** at `https://{releaseName}.ping-devops.com`, with the [Dashboard](../tools/dashboard.md) and the deployed Facile Apps.

Each piece has its own page in this section - see the [Maintainer Guide](architecture/maintainer-guide.md) for the operations view, or the sidebar for the full list.

## Release naming

The `releaseName` you choose threads through everything:

* Kubernetes namespace + Helm release name
* Hostname: `{releaseName}.ping-devops.com`
* PingOne environment name
* Dashboard URL: `https://facile.pingidentity.cloud/dashboard/{releaseName}`
* Branch (and therefore GH Action trigger) in Sample-CIAM-Deployment
