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

This creates a `squidui.config.json` file. Set `uiDir` to the folder where generated components should live.

## Add components

Install one or multiple components in one command:

```bash
npx @squidflare/squidui add button input card
```

The CLI never overwrites an existing file unless you explicitly pass `--force`:

```bash
npx @squidflare/squidui add button --force
```

Available components currently include Button, Input, Label, Card, Badge, Avatar, Checkbox, Switch, Separator, Skeleton, Alert, Tooltip, Tabs, and Dialog.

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
