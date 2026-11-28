# Release e publicação npm

Os pacotes possuem `publishConfig.access=public` e estão prontos para uma revisão de publicação, mas nenhum pacote foi publicado.

## Gate obrigatório

1. Confirmar disponibilidade do scope e dos nomes no npm.
2. Revisar licença, atribuições, `exports`, `files`, dependências e changelog.
3. Executar `pnpm typecheck`, `pnpm test`, `pnpm build` e `npm pack --dry-run` em cada pacote.
4. Validar instalação dos tarballs em um consumidor limpo.
5. Obter autorização explícita para publicar.

## Versionamento

Use `pnpm changeset` para registrar cada mudança pública. Após revisão, `pnpm version:packages` atualiza versões e changelogs. A CI normal só valida; o comando de publicação deve ser executado separadamente por uma pessoa autorizada.

A publicação deve ocorrer somente por um processo manual, revisado e autenticado, com provenance/OIDC quando disponível. Não usar token persistente no repositório e não executar `npm publish` como parte da CI normal.

## Script local seguro

Copie `.env.example` para `.env` e preencha `NPM_TOKEN` somente localmente. O arquivo `.env` é ignorado pelo Git e pelo Docker:

```bash
pnpm npm:publish
```

Esse comando executa `dry-run` por padrão. A publicação real exige as duas flags explícitas:

```bash
pnpm npm:publish -- --publish --confirm-npm-publish
```

O token é carregado sem ser impresso, usado por uma configuração npm temporária e removido ao final.
