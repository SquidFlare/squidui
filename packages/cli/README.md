# `@squidflare/squidui`

The SquidUI CLI installs readable, editable component source files into your project. It follows the copy-source model: generated files belong to your application and can be customized with your own Tailwind classes, tokens, and behavior.

## Install

```bash
npm install --save-dev @squidflare/squidui
```

You can also use pnpm, Yarn, or Bun:

```bash
pnpm add --save-dev @squidflare/squidui
yarn add --dev @squidflare/squidui
bun add --dev @squidflare/squidui
```

## Initialize a project

```bash
npx @squidflare/squidui init
```

This creates a `squidui.config.json` file with the shadcn-style copy-source defaults:

```json
{
  "componentDir": "src/components/ui",
  "alias": "@/components/ui",
  "utils": "@/components/ui/squidui-utils"
}
```

The generated components live in `src/components/ui`. Configure your app's existing TypeScript/Vite/Next alias so `@/*` resolves to `src/*`; imports then stay consistent and readable:

```tsx
import { Button } from "@/components/ui/button";
```

SquidUI records the alias in its config but does not create an operating-system symlink named `@`: in shadcn-style projects, `@` is a bundler/TypeScript path alias, which works across Windows, macOS, Linux, Vite, Next.js, and React Native tooling.

## Add components

Install one or multiple components in one command:

```bash
npx @squidflare/squidui add button input card
```

With `squidui.config.json` initialized, omitting `--dir` uses `src/components/ui` automatically. You can still choose another in-project destination explicitly:

```bash
npx @squidflare/squidui add button --dir src/components/ui
```

The CLI never overwrites an existing file unless you explicitly pass `--force`:

```bash
npx @squidflare/squidui add button --force
```

Available components currently include Button, Input, Label, Card, Badge, Avatar, Checkbox, Switch, Separator, Skeleton, Alert, Tooltip, Tabs, Dialog, Carousel, and Chart.

## Tailwind CSS

SquidUI components are designed for Tailwind CSS. Add Tailwind to your global stylesheet according to your application setup:

```css
@import "tailwindcss";
```

## Links

- Documentation: https://ui.squidflare.com/
- Source and issues: https://github.com/SquidFlare/squidui

## License

MIT © SquidFlare
