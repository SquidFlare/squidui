# SquidUI documentation

## Principles

- simple before complete;
- accessible by default;
- light and dark themes;
- English, Brazilian Portuguese, and Simplified Chinese;
- one component at a time;
- Web and Native share tokens, not necessarily implementations.

## Components

The catalog and platform status are in [`components/README.md`](components/README.md) and [`platforms.md`](platforms.md).

Documentation releases are managed separately from the application runtime. See [`versioning.md`](versioning.md) for the latest-version default, immutable historical snapshots, and the release checklist.

Every component page should include purpose, platforms and status, package and CLI installation, a minimal example, variants, props, states, tokens, accessibility, keyboard/gesture behavior, Web/Native differences, dependencies, tests, and troubleshooting.

## Copy-source installation

The SquidUI CLI installs multiple components in one operation:

```bash
npx squidui add button input dialog --dir src/components/ui
```

Components are copied into a configurable project folder as readable TypeScript/TSX source. Installation is idempotent, shows conflicts before replacement, supports `--dry-run`, `--json`, and requires explicit `--force` for overwrites.

## Decision flow

Before implementing a component, define the problem, required variants, states and sizes, keyboard/screen-reader/touch behavior, and whether the appearance is shared with Native or only through tokens.
