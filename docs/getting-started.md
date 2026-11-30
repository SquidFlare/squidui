# Getting started

## From npm

Install the SquidUI CLI in an existing application:

```bash
npm install --save-dev @squidflare/squidui
npx squidui init
npx squidui add button input label card --dir src/components/ui
```

The CLI installs source files into your project. Tailwind CSS v4 is required for Web components.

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

## Web packages

For workspace development, install the Web dependencies:

```bash
pnpm add @squidui/core @squidui/react react tailwindcss @tailwindcss/vite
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

## Native / Expo

```bash
pnpm add @squidui/core @squidui/native react react-native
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
