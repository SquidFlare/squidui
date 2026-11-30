# SquidUI

Design system multiplataforma da SquidFlare, com componentes adicionados um por vez.

## Estado atual

A primeira fatia implementada é `@squidui/core`, sem dependências de DOM ou React. Ela fornece:

- tokens semânticos tipados para web, Electron e React Native;
- temas `light`, `dark` e `system`;
- conversão para CSS custom properties;
- mensagens básicas em inglês (`en`), português do Brasil (`pt-BR`) e chinês simplificado (`zh-CN`).

## Direção do projeto

O SquidUI seguirá um fluxo simples, inspirado na ideia de copy-source:

1. escolher um componente;
2. decidir sua aparência, estados e acessibilidade;
3. implementar o componente web;
4. documentar o uso;
5. adicionar a implementação native quando fizer sentido.

Não buscamos paridade total de componentes de uma vez. Cada componente será discutido e aprovado individualmente.

## Tema e idioma

O pacote core não altera o DOM. A camada web poderá aplicar as variáveis retornadas por `getThemeVariables("light")` ou `getThemeVariables("dark")` em um elemento raiz. Os componentes devem receber mensagens traduzidas ou usar `getMessages("en")`, `getMessages("pt-BR")` ou `getMessages("zh-CN")`.

Na Web, Tailwind CSS v4 é obrigatório. Depois de instalar `@squidui/react`, importe `@squidui/react/tailwind.css` no CSS global do consumidor.

## Desenvolvimento

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

## Pacotes do MVP

- `@squidui/core`: tokens, temas e mensagens compartilháveis.
- `@squidui/react`: Button e Input acessíveis para Web/Electron.
- `@squidui/native`: contratos de acessibilidade e tema para a camada nativa.
- `@squidflare/squidui`: CLI de instalação copy-source de múltiplos componentes.

Fixtures de consumo ficam em `fixtures/web-vite` e `fixtures/expo`.

A página de documentação local fica em `fixtures/docs`; execute `pnpm docs:dev` para abrir o catálogo, páginas individuais, sandbox, instalação por npm/pnpm/yarn/bun e CLI copy-source.

Guia de início: [`docs/getting-started.md`](docs/getting-started.md).

O SDK ainda está em pré-publicação. A publicação npm só deve ocorrer após revisão, `npm pack --dry-run`, CI verde e autorização explícita.
