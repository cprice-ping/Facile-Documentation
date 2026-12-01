---
layout: layouts/facile.njk
title: Bespoke Deployment
eleventyNavigation:
  key: Bespoke
  parent: Deployment
  order: 3
---

Bespoke deployment provides a `values.yaml` file that contains everything that's needed to **manually** deploy the Facile chart.
The Step 2 form allows for the customization of the deployment and associated Use Case configuration.

![Facile Deployer step 2: Choose Options form with checkboxes for PingFederate authN policies, PingDirectory use cases, PingVerify, PingAccess, and PingAuthorize, and the Initialize and Download button](/public/deployer-step2-options.png)

### Manual Helm deployment

To manually install via Helm, run the following command:

`helm install {releaseName} --repo https://cprice-ping.github.io/helm-charts ping-facile -f {filename}.yaml`

### Deleting the Release

Unlike [Auto-Deployment](./auto/), Bespoke deployments need to be manually cleaned up.

- **Helm:** `helm uninstall {releaseName}`
- **PVCs:** `kubectl delete pvc --selector=app.kubernetes.io/instance={releaseName}`
- **PingOne:** Delete the `Admin SSO - {product}` applications (`Connections --> Applications`)

### Reusing the Release Name

You can reuse the Release Name - but you **must** delete the PVCs in-between deployments (the `pingconfig` assumes that nothing exists and builds from scratch)
