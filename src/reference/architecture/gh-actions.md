---
title: GH Actions
eleventyNavigation:
  key: GH Actions
  order: 6
---

**Repo:** [Sample-CIAM-Deployment](https://github.com/cprice-ping/Sample-CIAM-Deployment) *(private)* - this is the automation hub that turns a branch push into a running stack.

## How it works

The repo contains only two workflows - no chart, no profiles. Branches *are* releases:

### deploy-trial.yaml

Triggers on push to any branch except `main` \ `master` \ `qa`:

1. Decodes `KUBE_CONFIG_YAML` (repo secret) to reach the cluster
2. Creates a namespace named after the branch, plus the `devops-secret` (`PING_IDENTITY_DEVOPS_USER` \ `PING_IDENTITY_DEVOPS_KEY` \ EULA)
3. Runs `helm upgrade --install {branch} --repo https://cprice-ping.github.io/helm-charts ping-facile -n {branch} -f values/{branch}.yaml`
4. Opens an automated PR to `qa` (notification trail)

The `values/{branch}.yaml` file is what the [Deployer](deployer.md) commits - base64-encoded values built from the deploy form, decoded by the Deploy Postman collection into a commit on this repo.

### uninstall-trial.yaml

Triggers on branch **delete** - runs `helm uninstall` and namespace cleanup. Deleting the branch is the delete button's backend.

## Secrets required

| Secret | Used for |
| --- | --- |
| `KUBE_CONFIG_YAML` | Base64 kubeconfig with namespace-admin rights on the cluster |
| `PING_IDENTITY_DEVOPS_USER` \ `PING_IDENTITY_DEVOPS_KEY` | DevOps registry keys for pulling Ping product images (injected as `devops-secret`) |

## Operational notes

* **Branch = namespace = release name.** Branch names must be valid k8s namespace names (lowercase alphanumeric + `-`)
* The `qa` branch is a parking branch for the automated PRs - deploys never run from it
* `helm upgrade --install` means re-pushing the same branch **upgrades** the release; delete the branch to tear down
* If the cluster moves, the only thing to update is `KUBE_CONFIG_YAML`
