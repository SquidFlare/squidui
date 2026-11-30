# SquidUI

SquidUI is an open-source, Tailwind CSS v4 UI system by SquidFlare. It provides accessible React components, React Native contracts, design tokens, and a copy-source CLI inspired by the workflow of shadcn/ui.

## Install from npm

The main package is the copy-source CLI. It installs readable, editable component files into your application:

```bash
npm install --save-dev @squidflare/squidui
npx squidui init
npx squidui add button input label card --dir src/components/ui
```

You can install multiple components in one command. Generated files belong to your project and are safe to customize.

## Install from GitHub

Clone the repository when you want the documentation, registry, source packages, and development fixtures:

```bash
git clone https://github.com/SquidFlare/squidui.git
cd squidui
corepack enable
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

Run the documentation locally with `pnpm docs:dev`, then open `http://127.0.0.1:4173/`.

## Packages

- `@squidflare/squidui`: copy-source CLI and component registry.
- `@squidui/core`: shared tokens, themes, and messages.
- `@squidui/react`: accessible React Web components.
- `@squidui/native`: React Native contracts and implementations.

The CLI is the recommended consumer entry point. The source packages remain available for workspace development and platform-specific integrations.

## Web requirements

Tailwind CSS v4 is required for Web components. Import the SquidUI stylesheet in the consumer's global CSS:

```css
@import "@squidui/react/tailwind.css";
```

All Web components accept `className` and use the `cn` utility to merge Tailwind classes predictably.

## Development

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm docs:build
```

The documentation site supports English, Brazilian Portuguese, and Simplified Chinese.

## Deployment

The documentation is a static Vite build and can run on GitHub Pages or behind nginx in Portainer. See [`docs/deployment.md`](docs/deployment.md).

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md), then create changes from `main`. Production deployment is promoted through `prod`.

## License and security

The license is being finalized during the MVP phase. Do not report vulnerabilities publicly before a fix is available; see [`SECURITY.md`](SECURITY.md).
