# AGENTS.md — SquidUI

## Missão

Construir e manter a biblioteca open-source SquidUI da SquidFlare: design system original, componentes React Web baseados em Radix, React Native/Expo com implementação nativa, ícones, CLI, registry e documentação por plataforma.

## Regras de trabalho

- Trabalhar por fases e fatias verticais; não declarar algo implementado sem código, testes e documentação.
- Compartilhar tokens, nomes semânticos e contratos entre plataformas quando possível; documentar divergências entre Web/Electron e React Native.
- Priorizar WCAG 2.2 AA, teclado, foco visível, leitor de tela, touch targets e reduced motion.
- Usar Radix somente na Web; React Native não deve depender de DOM ou Radix Web.
- Manter APIs TypeScript tipadas, exports explícitos, tree-shaking, SSR/hidratação e nenhum acesso a `window` no import time.
- Não publicar npm, criar releases/tags ou alterar infraestrutura sem autorização explícita.
- Não copiar marca, código ou documentação de shadcn/MUI; auditar licenças e atribuições.
- Nunca sobrescrever arquivos de consumidor sem diff, confirmação ou `--force` explícito quando o CLI existir.
- O CLI deve seguir o modelo copy-source: instalar um ou vários componentes em uma pasta de destino configurável, gerando arquivos legíveis, editáveis e pertencentes ao consumidor.
- A documentação é parte da implementação: cada componente precisa de página com instalação, uso, props, variantes, estados, acessibilidade, tokens, plataformas, testes e divergências Web/Native.
- O registry deve ser versionado e validado por schema, com hashes e dependências declaradas; nunca executar código remoto arbitrário ou scripts de postinstall sem consentimento.

## Workspace e qualidade

O workspace canônico é `C:\\Users\\fabri\\dev\\squidui`. O monorepo usa pnpm, TypeScript strict e Vitest.

Antes de concluir uma fase, executar:

```text
pnpm typecheck
pnpm test
pnpm build
```

Componentes novos devem incluir estados acessíveis, testes, documentação e changeset quando alterarem API pública. Nenhuma publicação npm foi autorizada.

