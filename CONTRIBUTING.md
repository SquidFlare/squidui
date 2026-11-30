# Contributing to SquidUI

## Development setup

```bash
git clone https://github.com/SquidFlare/squidui.git
cd squidui
corepack enable
pnpm install
```

Create feature branches from `main`. The `prod` branch is reserved for release promotion and deployment.

## Before opening a pull request

Run:

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm registry:check
pnpm release:check
pnpm docs:build
```

Every new component must include accessible states, tests, documentation, and a Changeset when it changes a public API.

## Component standards

- Keep TypeScript APIs explicit and tree-shakeable.
- Support visible focus, keyboard interaction, screen readers, touch targets, and reduced motion.
- Web components use Tailwind CSS v4 and accept `className`.
- React Native implementations must not depend on DOM or Radix Web.
- Copy-source files must remain readable and editable after installation.
- Never overwrite consumer files without an explicit `--force` flag.

## Pull requests

Keep changes focused and explain the user-visible behavior. Include screenshots or browser verification for documentation and UI work. Do not publish npm packages or create releases from a pull request.
