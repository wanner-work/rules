# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.1] - 2026-12-30

### Changed

- Document and test the existing folder rules in projects split into `client/`, `server/` and optional `shared/`.
- Refer to `/classes/` and `/hooks/` without assuming `src/` in the mutable-constant diagnostic.

## [1.3.0] - 2026-12-30

### Changed

- Allow Oxlint 1.70 and newer without an upper peer dependency bound.
- Use stable `tsrs` for type-aware linting and declaration builds. The documented `tsrs` setup requires Oxlint 1.92 or newer.
- Document that folder rules also apply in `src/server/` and `server/`.

### Fixed

- Apply top-level function rules to inline exports, including in `src/server/methods/`. Framework folders such as `src/server/rpc/` still use general linting and type checking.

## [1.2.0] - 2026-12-07

### Added

- Class rules for `/classes/`: `class-name-pascal-case`, `class-filename-matches-name`, `class-one-per-file`, `class-require-default-export`
- Type rules for `/types/`: `type-name-pascal-case`, `type-filename-matches-name`, `type-one-per-file`, `type-require-default-export`
- `type-prefer-interface` (warning): type aliases that only combine or reshape object types should be interfaces
- `interface-no-type-alias`: `/interfaces/` contains interfaces only
- `constant-no-mutable-state`: no `let`, `var`, `Map`, `Set`, setters or mutations in constants files
- `shadcn` option for `defineConfigWithRules` that adds `@shadcn/lint` with all six rules (optional peer dependency)

## [1.1.2] - 2026-12-07

### Changed

- Update dev dependencies (oxlint 1.96, oxfmt 0.81, oxlint-tsgolint 7, tsdown 0.23, bumpp 12, @types/node 26)
- Generate type declarations with `tsrs` instead of `@typescript/native-preview`

## [1.1.1] - 2026-06-26

### Fixed

- Empty release fix

## [1.1.0] - 2026-06-26

### Added

- Allow both /src/{folder} and /{folder} for more complex project setups

### Fixed

- Prevent issue with things like /src/components/hooks where the hooks directory then was handled as hooks

## [1.0.1] - 2026-06-25

- Change to src/{folder} to prevent issues with src/types/components or similar.

## [1.0.0] - 2026-06-18

- Initial release
