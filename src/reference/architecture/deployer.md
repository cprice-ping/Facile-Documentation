---
title: Deployer
eleventyNavigation:
  key: Deployer
  order: 2
---

The [Deployer](https://github.com/cprice-ping/Facile-Deployer-Container) is the web frontend that drives everything else. It's a Node.js app (Fastify) with a SQLite database that tracks Releases and Messages.

* Live instance: https://facile.pingidentity.cloud
* Repo: https://github.com/cprice-ping/Facile-Deployer-Container

## What it does

1. **Collects PingOne credentials** (Admin API URL, Worker App `client_id` \ `client_secret`) and the release name
2. **Initializes the PingOne Admin Environment** - creates the Release Environment, roles, and Admin SSO apps for PF \ PA \ PAZ (via the Initialize \ AdminSSO Postman collections)
3. **Builds the `values.yaml`** from your capability \ use-case selections
4. **Triggers the deployment** - either by committing to the [GH Actions repo](gh-actions.md) (Automatic) or by handing you the `values.yaml` (Bespoke)
5. **Tracks the release** - status lamps on the board, pod states
6. Launches the Release Dashboard at `/dashboard/{releaseName}`

## Configuration

Everything is environment-driven (`src/config.js`):

* `ghUserId` \ `ghToken` \ `ghRepoName` - GitHub credentials used to commit release branches
* `initializeCollectionUrl` \ `deployCollectionUrl` \ `releaseAsyncCollectionUrl` \ `adminSsoCollectionUrl` \ `cleanupCollectionUrl` - the Postman collections it runs via Newman
* `pingOne.*` - Worker credentials for the PingOne APIs
* `ldap.*`, `facile.*` - credentials handed to the stack during configuration

>Note: The live instance's credentials live in the container's environment - if you're standing up your own Deployer, start from `.env.example` in the repo.

## Running it

```bash
docker build -t pricecs/facile-deployer:0.0.1 .
docker run --rm --env-file .env -p 3000:3000 -v $(pwd)/.data:/app/.data pricecs/facile-deployer:0.0.1
```

or `docker-compose up --build`. The SQLite DB (`Facile.db`) is created on first start.

## Deleting a release

The Delete button on the board runs the cleanup collection - `helm uninstall` plus PingOne cleanup. Bespoke releases clean up [manually](../../deployment/bespoke.md).
