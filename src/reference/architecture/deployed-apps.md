---
title: Deployed Apps
eleventyNavigation:
  key: Deployed Apps
  order: 8
---

**Repo:** [Facile-Apps](https://github.com/cprice-ping/Facile-Apps) - apps that run *inside* each release, deployed by the [Helm Chart](helm-chart.md) as the `{releaseName}-facile-apps` pod (image `pricecs/facile-apps:latest`).

The container is release-aware: the chart sets `RELEASENAME`, and its ServiceAccount (`{releaseName}-facile-apps`) gets read-only `pods get/list` + `pods/log get` RBAC from `rbac-facile-apps.yaml` (chart 0.6.17+).

## What's in it

| App | Path | Purpose |
| --- | --- | --- |
| PF Widget | `/widget/redirect`, `/widget/redirectless` | PingFed AuthN Widget in both modes |
| PingOne Protect | `/protect` | Server-side Puppeteer bot hitting the PF login - shows Protect captcha injection working (or not) |
| Pod Log Viewer | `/logs` | Live pod \ container log viewer - authenticates to the k8s API with its own ServiceAccount token |
| CIMD | `/cimd-demo`, `/callback` | Client ID Metadata Document demo for the Agentic use case (config comes from the chart's `configmap-cimd.yaml`) |
| Token Exchange | `/token-exchange` | RFC 8693 on-behalf-of delegation demo |

## The log viewer

`/logs` lists the pods in the release's own namespace and can live-follow any container - it's the machine output panel of the Andon Board for a running release. No extra setup is needed as long as the chart is at 0.6.17+; without the RBAC binding the API returns 403.

## Building the image

```bash
cd apps
docker build -t pricecs/facile-apps:latest .
docker push pricecs/facile-apps:latest
```

The chart pulls `:latest` with `imagePullPolicy: Always`, so a push makes the next deploy pick it up. Running pods keep the old image until restarted.
