# Release and npm publishing

The main public package is `@squidflare/squidui`, which contains the copy-source CLI and registry. The workspace also contains the internal core, React, and Native packages.

## Required gate

1. Confirm scope and package availability on npm.
2. Review license, attribution, exports, files, dependencies, and changelog.
3. Run `pnpm typecheck`, `pnpm test`, `pnpm build`, and `npm pack --dry-run`.
4. Validate installation in a clean consumer.
5. Obtain explicit authorization to publish.

## Local publishing

Copy `.env.example` to `.env` or use `.npm.env` locally. Never commit credentials.

```bash
pnpm npm:publish
```

The default is a dry-run. A real publication requires explicit flags:

```bash
pnpm npm:publish -- --publish --confirm-npm-publish
```

The script uses a temporary npm configuration and removes it at the end. If account 2FA is enforced, use a granular token with Bypass 2FA for automation or provide `NPM_OTP` for an interactive publish.
