# Getting started

## From npm

Install the published SquidUI CLI in an existing application:

```bash
npm install --save-dev @squidflare/squidui
npx squidui init
npx squidui add button input label card --dir src/components/ui
```

`init` records the default copy-source directory as `src/components/ui` and the import alias as `@/components/ui`. Configure `@/*` to resolve to `src/*` in the app's TypeScript/bundler config, then import generated files like this:

```tsx
import { Button } from "@/components/ui/button";
```

The `@` entry is a TypeScript/bundler path alias, not an operating-system symlink. This keeps the same import contract on Windows, macOS, Linux, Vite, Next.js, and Expo.

The CLI installs source files into your project. Tailwind CSS v4 is required for the generated Web source. The command above was verified against `@squidflare/squidui@0.0.2` in a clean npm project.

### Other package managers

```bash
pnpm add --save-dev @squidflare/squidui
pnpm exec squidui init
pnpm exec squidui add button input label card --dir src/components/ui

yarn add --dev @squidflare/squidui
yarn exec squidui init
yarn exec squidui add button input label card --dir src/components/ui

bun add --dev @squidflare/squidui
bunx squidui init
bunx squidui add button input label card --dir src/components/ui
```

The generated files are intentionally local and editable. Repeating `add` without `--force` stops when a file already exists; review the diff before using `--force`.

## From GitHub

Use the repository when developing SquidUI or running the documentation:

```bash
git clone https://github.com/SquidFlare/squidui.git
cd squidui
corepack enable
pnpm install
pnpm docs:dev
```

Open `http://127.0.0.1:4173/`.

## Web packages in the workspace

The packages below are monorepo workspace packages and are not published to npm yet. Use them after cloning the repository and running `pnpm install`:

```bash
pnpm --filter squidui-web-vite build
```

Import the stylesheet globally:

```css
@import "@squidui/react/tailwind.css";
```

```tsx
import { Button, Input, Label } from "@squidui/react";

export function ProfileForm() {
  return (
    <form>
      <Label htmlFor="name">Name</Label>
      <Input id="name" />
      <Button>Continue</Button>
    </form>
  );
}
```

All Web components accept `className` and merge Tailwind classes through `cn`:

```tsx
import { Button, cn } from "@squidui/react";

<Button className={cn("w-full", "sm:w-auto")}>Continue</Button>;
```

## Native / Expo workspace package

`@squidui/core` and `@squidui/native` are workspace packages for the current monorepo and are not published to npm yet. From a cloned repository, run `pnpm install` at the root and build the native package with:

```bash
pnpm --filter @squidui/native build
```

```tsx
import { Button, Input } from "@squidui/native";

<Input accessibilityLabel="Email" />
<Button onPress={submit}>Continue</Button>
```

## Validation

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm docs:build
```
