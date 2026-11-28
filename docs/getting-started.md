# Getting started

Para abrir a documentação local, mantenha este comando rodando em um terminal:

```bash
pnpm docs:dev
```

Acesse `http://127.0.0.1:4173/`.

## Web

Depois de uma release npm autorizada:

```bash
pnpm add @squidui/core @squidui/react react
```

```tsx
import { Button, Input, Label } from "@squidui/react";

<Label htmlFor="name">Nome</Label>
<Input id="name" />
<Button>Continuar</Button>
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

Para manter o código no projeto consumidor:

```bash
pnpm dlx @squidui/cli init
pnpm dlx @squidui/cli add button input label card --dir src/components/ui
```

Os arquivos gerados são locais, legíveis e editáveis. O CLI não sobrescreve conflitos sem `--force` explícito.
