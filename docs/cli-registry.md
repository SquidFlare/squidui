# CLI and Copy-Source Registry

## Purpose

`@squidflare/squidui` is the currently published npm package. It installs SquidUI components directly into the consumer project. The generated source stays local, readable, editable, and under the consumer's version control.

The runtime workspace packages (`@squidui/core`, `@squidui/react`, and `@squidui/native`) are not published yet. Do not document them as registry dependencies until a release publishes them.

```bash
npx squidui init
npx squidui add button input dialog --dir src/components/ui
npx squidui list
npx squidui diff button input
npx squidui doctor
```

`init` creates `squidui.config.json` without overwriting an existing configuration. `list` shows the local catalog. `diff` reports files present or missing in the destination. `doctor` checks the project root. All commands support `--json`; write operations support `--dry-run`.

`add` accepts multiple components in one command. `--dir` selects the destination folder. Existing files are never replaced without an explicit `--force`.

## Versioned registry

The catalog lives in `packages/cli/registry`. `manifest.json` describes each component, platform, and contract version. The TSX source files are shipped with the CLI so installations are auditable and reproducible without executing remote code.

Run `pnpm registry:check` before building or releasing.

## Security and integrity

- `--dry-run` does not write files.
- `--force` is required to replace existing files.
- Paths are validated against traversal and destinations outside the project root.
- The CLI never executes arbitrary registry scripts.
- Conflicts fail with actionable messages and do not leave partial installations when rollback is possible.

## Acceptance criteria

A clean Vite, Next.js, Electron, or Expo fixture must install at least three components in one command, inspect the generated files, compile, and run its tests. Repeating the command must not duplicate or corrupt files.
