# CLI e registry copy-source

## Objetivo

O `@squidflare/squidui` instala componentes SquidUI diretamente no projeto consumidor, mantendo o código local, legível, editável e sob controle de versão do consumidor. O fluxo deve ser familiar para usuários de ferramentas copy-source, mas com contratos e identidade próprios do SquidUI.

## Comandos planejados

```bash
pnpm dlx @squidflare/squidui init
pnpm dlx @squidflare/squidui add button input dialog --dir src/components/ui
pnpm dlx @squidflare/squidui list
pnpm dlx @squidflare/squidui diff button input
pnpm dlx @squidflare/squidui doctor
```

`init` cria `squidui.config.json` sem sobrescrever uma configuração existente. `list` mostra o catálogo local. `diff` informa quais arquivos estão presentes ou ausentes no destino. `doctor` verifica a raiz do projeto e o estado mínimo para instalação. Todos aceitam `--json`; operações de escrita aceitam `--dry-run`.

`add` aceita múltiplos componentes e resolve o grafo de dependências. `--dir` define a pasta de destino; quando omitido, o CLI detecta a convenção do projeto ou solicita uma escolha. A operação deve ser idempotente e apresentar conflitos antes de qualquer substituição.

## Registry versionado

O catálogo fica em `packages/cli/registry`: `manifest.json` descreve cada componente, plataforma e versão do contrato; os arquivos TSX ficam ao lado como fontes copy-source. O pacote CLI inclui esse diretório para que uma instalação seja auditável e reproduzível sem buscar código remoto.

`pnpm registry:check` valida o manifesto, os caminhos e a presença de todas as fontes antes do build/release.

## Segurança e integridade

- `--dry-run` não escreve arquivos.
- `--force` é obrigatório para substituir arquivos existentes.
- Caminhos são validados contra traversal, links e destinos fora da raiz do projeto.
- O registry usa JSON Schema versionado, namespace, plataforma, arquivos, dependências, peer dependencies, hashes, licença e versão mínima do CLI.
- O CLI não executa scripts arbitrários do registry nem instala dependências sem apresentar o plano ao usuário.
- Componentes e dependências incompatíveis devem falhar com mensagens acionáveis e sem deixar uma instalação parcial quando rollback for possível.

## Critério de aceite

Uma fixture limpa de Vite, Next.js, Electron e Expo deve conseguir instalar pelo menos três componentes em uma chamada, revisar os arquivos gerados, compilar e executar os testes correspondentes. Repetir o comando não deve duplicar ou corromper arquivos.
