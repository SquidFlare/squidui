# Deployment

## Branches

- `main` is the continuously updated branch. Changes are validated by CI.
- `prod` is the promotion branch. Only pushes to `prod` trigger the Portainer webhook.
- `main` is the GitHub default branch. Promote the tested `main` commit to `prod` only when publishing a release.

## Portainer

Create a Portainer Stack from this repository using `docker-compose.yml`. The stack builds the static documentation site and serves it through nginx.

The service intentionally does not declare a registry image. Portainer must build the image from the repository source; this prevents a pre-deploy `compose pull` from trying to download an unpublished `squidflare/squidui` image.

Every Portainer deployment in the SquidFlare environment must attach to the existing external Docker network `core_network`. Create that network once on the Docker host before deploying the stack:

```bash
docker network create core_network
```

The Compose file declares `core_network` as external, so it will not create or remove the shared network. Do not replace it with a generated project network.

The service and container name are intentionally fixed as `squidui`; Compose will not create a generated name such as `squidui-1`.

In Portainer, use the repository/stack deployment action that performs a build or recreate from the Compose file. Do not use “Pull and redeploy” for this source-built stack unless a registry image is introduced later.

The container listens on port `3000` and declares it with Compose `expose`; it does not publish a host port. Route your reverse proxy or ingress to `squidui:3000` over `core_network`. This keeps the service private to the shared Docker network instead of exposing `8080:80` on the host.

The GitHub Actions workflow expects a GitHub Actions repository secret named `PORTAINER_WEB_HOOK`. The webhook value is never stored in the repository or in the Compose file.

## Pages alternative

The docs build is static and can also be deployed to a static host such as GitHub Pages. In that model, no VPS or container is needed for documentation delivery. Keep the Portainer stack for a custom domain, private infrastructure, or other services that need a long-running process.
