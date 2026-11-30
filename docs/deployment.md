# Deployment

## Branches

- `main` is the continuously updated branch. Changes are validated by CI.
- `prod` is the promotion branch. Only pushes to `prod` trigger the Portainer webhook.

## Portainer

Create a Portainer Stack from this repository using `docker-compose.yml`. The stack builds the static documentation site and serves it through nginx.

The service and container name are intentionally fixed as `squidui`; Compose will not create a generated name such as `squidui-1`.

The default port is `8080`, so the site is available at `http://HOST:8080/`. Change the host-side port in the stack if another service already uses it.

The GitHub Actions workflow expects a GitHub Actions repository secret named `PORTAINER_WEB_HOOK`. The webhook value is never stored in the repository or in the Compose file.

## Pages alternative

The docs build is static and can also be deployed to a static host such as GitHub Pages. In that model, no VPS or container is needed for documentation delivery. Keep the Portainer stack for a custom domain, private infrastructure, or other services that need a long-running process.
