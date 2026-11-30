# Getting started

Para abrir a documentação local, mantenha este comando rodando em um terminal:

```bash
pnpm docs:dev
```

Acesse `http://127.0.0.1:4173/`.

## Web

Depois de uma release npm autorizada, instale o SDK Web com Tailwind CSS v4:

```bash
pnpm add @squidui/core @squidui/react react tailwindcss @tailwindcss/vite
```

No CSS global do projeto consumidor:

```css
@import "@squidui/react/tailwind.css";
```

```tsx
import { Button, Input, Label } from "@squidui/react";

<Label htmlFor="name">Nome</Label>
<Input id="name" />
<Button>Continuar</Button>
```

Todos os componentes aceitam `className` e usam `cn` para combinar classes Tailwind, mantendo os overrides do projeto consumidor previsíveis:

```tsx
import { Button, cn } from "@squidui/react";

<Button className={cn("w-full", "sm:w-auto")}>Continuar</Button>
```

## Native / Expo

```bash
pnpm add @squidui/core @squidui/native react react-native
```

```tsx
import { Button, Input } from "@squidui/native";

<Input accessibilityLabel="E-mail" />
<Button onPress={submit}>Continuar</Button>
```

## Copy-source

Para manter o código no projeto consumidor, o Tailwind continua obrigatório:

```bash
pnpm dlx @squidflare/squidui init
pnpm dlx @squidflare/squidui add button input label card --dir src/components/ui
```

Os arquivos gerados são locais, legíveis e editáveis. O CLI inclui `squidui-utils.ts` com a função `cn` e não sobrescreve conflitos sem `--force` explícito.
