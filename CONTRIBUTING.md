# Contribuindo com SquidUI

1. Crie uma branch a partir de `master`.
2. Faça uma mudança vertical pequena, com testes e documentação.
3. Para mudanças públicas, adicione um Changeset com `pnpm changeset`.
4. Rode `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm registry:check` e `pnpm release:check`.
5. Não publique npm localmente; releases passam por revisão e autorização explícitas.

Componentes Web devem manter teclado, foco e semântica acessíveis. Componentes Native devem documentar divergências de gestos, teclado virtual e leitor de tela.
