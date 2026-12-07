<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/readme-dark.png" />
  <img alt="wanner.work/rules — Agents write a lot of code. Keep it in shape." src="./.github/assets/readme-light.png" />
</picture>

# wanner.work / rules

A monorepo of opinionated configs and rule packs for building consistent
React + TypeScript projects. Each package is published under the
`@wanner.work/*` scope and can be installed independently.

The two packages in the repo today are:

- [`@wanner.work/oxlint-rules`](./packages/oxlint-rules) — an
  [oxlint](https://oxc.rs/docs/guide/usage/linter.html) config wrapper that
  bundles a set of rules for writing consistent code. It enforces a small
  [folder convention](https://rules.wanner.work/rules/folders) and a set of
  declaration-style rules (component shape, method exports, hook naming, etc.)
  so that every file in your project follows the same pattern.
- [`@wanner.work/oxfmt-rules`](./packages/oxfmt-rules) — an
  [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) config wrapper that
  bundles a set of formatting defaults. The wrapper is intentionally light:
  it ships opinionated values for the common layout and sorting options, and
  stays out of your way for everything else.

## Repository structure

```
.
├── packages/
│   ├── oxlint-rules/   # @wanner.work/oxlint-rules — published to npm
│   └── oxfmt-rules/    # @wanner.work/oxfmt-rules  — published to npm
├── docs/               # website (rules-docs), served at rules.wanner.work
└── CODESTYLE.md        # central codestyle reference for humans and agents
```

## Packages

- [`@wanner.work/oxlint-rules`](./packages/oxlint-rules/README.md) — folder-scoped linting rules for components, interfaces, methods, constants, hooks, and more. See its [README](./packages/oxlint-rules/README.md) for the full rule list and usage.
- [`@wanner.work/oxfmt-rules`](./packages/oxfmt-rules/README.md) — formatting defaults with built-in import and `package.json` sorting. See its [README](./packages/oxfmt-rules/README.md) for the option reference and usage.

## CODESTYLE.md

[`CODESTYLE.md`](./CODESTYLE.md) at the repo root is the central codestyle
reference for humans and coding agents. It is served at
[rules.wanner.work/CODESTYLE.md](https://rules.wanner.work/CODESTYLE.md).
Projects copy it to their root and link it from `AGENTS.md` (and `CLAUDE.md`
if present) in a `## Codestyle` section.

## Website

The [`docs/`](./docs) workspace (`rules-docs`) is a Vite + React app
published at [rules.wanner.work](https://rules.wanner.work).

```bash
pnpm --filter rules-docs dev     # start the dev server
pnpm --filter rules-docs build   # build the website
```

## Development

This is a pnpm workspace.

```bash
pnpm install                                            # install all workspace dependencies
pnpm --filter @wanner.work/oxlint-rules build
pnpm --filter @wanner.work/oxlint-rules lint
pnpm --filter @wanner.work/oxlint-rules check
pnpm --filter @wanner.work/oxlint-rules format

pnpm --filter @wanner.work/oxfmt-rules build
pnpm --filter @wanner.work/oxfmt-rules lint
pnpm --filter @wanner.work/oxfmt-rules format
```

### Publishing

All `@wanner.work/*` packages are published to npm via GitHub Actions on every
version tag (`@wanner.work/<package>-v*`). See [`.github/workflows/publish.yaml`](./.github/workflows/publish.yaml).

```bash
pnpm --filter @wanner.work/oxlint-rules release
pnpm --filter @wanner.work/oxfmt-rules release
```

## License

MIT © wanner.work
