---
layout: layouts/facile.njk
title: Automatic Deployment
eleventyNavigation:
  key: Automatic
  parent: Deployment
  order: 2
---

Automatic deployment does a complete Fullstack implementation of the CIAM configuration with no prior understanding of DevOps.

![Facile Deployer step 1: PingOne Credentials form with Admin User API URL, Admin Worker App client ID and secret fields, environment name, and the Deploy button](/public/deployer-step1-credentials.png)

### Deployment Flow:

* PingOne details entered
* PingOne Admin Environment initialized
* Admin SSO Applications created for PF \ PA \ PAZ
* PingOne Release Environment created
  * Roles added to Admin User
  * `values.yaml` file created
  * `values.yaml` committed to GitHub repo
* GitHub Action triggered to perform `helm install` of Facile chart