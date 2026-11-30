# Documentação do SquidUI

## Princípios

- simples antes de completo;
- acessível por padrão;
- tema claro e escuro;
- inglês e português do Brasil;
- um componente por vez;
- web e native compartilham tokens, não necessariamente a implementação.

## Componentes

O catálogo e o status por plataforma estão em [`components/README.md`](components/README.md) e [`platforms.md`](platforms.md).

Cada componente deve ter:

- API TypeScript pequena e explícita;
- estados principais, incluindo disabled e invalid quando aplicável;
- foco visível e labels acessíveis;
- exemplos light/dark;
- exemplos em inglês e português quando houver texto interno;
- teste unitário e documentação curta.

## Instalação copy-source

O CLI do SquidUI deverá permitir instalar vários componentes em uma única operação, por exemplo:

```bash
pnpm dlx @squidflare/squidui add button input dialog --dir src/components/ui
```

Os componentes serão copiados para uma pasta configurável do projeto, em arquivos TypeScript/TSX e estilos legíveis, para que o consumidor possa revisar, adaptar e versionar o código. A instalação deve ser idempotente, mostrar o diff antes de substituir arquivos e recusar conflitos por padrão.

Cada componente instalado deve trazer ou apontar para seus tokens, dependências, tipos e documentação. O CLI deve suportar `--dry-run`, `--json`, `--force` explícito e diagnóstico de conflitos.

## Documentação por componente

Toda página de componente deve conter: propósito, plataformas e status, instalação por pacote e CLI, exemplo mínimo, variantes, props, estados, tokens, acessibilidade, teclado/gestos, diferenças Web/Native, dependências, testes e troubleshooting. Snippets precisam ser compiláveis em fixtures mantidas pelo projeto.

## Fluxo de decisão

Antes de implementar um componente, definir:

1. qual problema ele resolve;
2. quais variantes realmente são necessárias;
3. quais estados e tamanhos existem;
4. como ele se comporta em teclado, leitor de tela e touch;
5. se a aparência deve ser compartilhada com native ou apenas os tokens.

O SquidWatch pode automatizar tarefas, mas não é obrigatório para desenvolver o SquidUI.
