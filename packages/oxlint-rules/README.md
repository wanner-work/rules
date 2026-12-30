# @wanner.work/oxlint-rules

An Oxlint config wrapper with rules to write consistent code.

## Usage

Install the plugin in your project:

```bash
pnpm add -D @wanner.work/oxlint-rules oxlint tsrs
```

Then use the config wrapper.

```ts
import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules({
  ...
})
```

Oxlint 1.92 or later uses `tsrs` for type-aware linting and type checking
against your existing `tsconfig.json`. Run `pnpm exec tsrs --noEmit` to
check the full TypeScript project, including files Oxlint skips.

Folder rules match the folder name at any depth. In a split project, the
same rules apply to `client/components/`, `server/methods/` and
`shared/interfaces/`, for example. Use `shared/` only when you have code used
by both the client and the server. A single `src/` tree, including
`src/server/`, works the same way. No extra Oxlint configuration is needed.

### Tailwind / shadcn/ui

Pass `{ shadcn: true }` to add [`@shadcn/lint`](https://github.com/shadcn-ui/lint)
with all six design-system rules. `no-restyle` and `no-arbitrary-values`
allow layout classes, and `components/ui/**` may style its own internals.
Requires Tailwind CSS v4 and oxlint 1.80 or later.

```bash
pnpm add -D @shadcn/lint
```

```ts
import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules({}, { shadcn: true })
```

Your own `rules` and `settings` still win over the preset.

## Included rules

| Rule                                                   | Description                                                                             |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `rules/component-naming-convention`                    | Require component default export names to start with uppercase and match the file name. |
| `rules/component-one-per-file`                         | Require component files to contain only one component.                                  |
| `rules/component-require-default-export`               | Require component files to have a default export.                                       |
| `rules/component-default-export-function-declaration`  | Require component default exports to be function declarations.                          |
| `rules/component-props-interface`                      | Require a local, non-exported `interface Props` in component files.                     |
| `rules/component-outside-components-folder`            | Disallow component definitions outside the `/components` folder (warning).              |
| `rules/interface-name-pascal-case`                     | Require interface names to use PascalCase.                                              |
| `rules/interface-filename-matches-name`                | Require interface file names to match interface names.                                  |
| `rules/interface-one-per-file`                         | Require exactly one interface declaration per interface file.                           |
| `rules/interface-require-default-export`               | Require interface declarations in interface files to be default exported.               |
| `rules/interface-no-i-prefix`                          | Disallow interface names that start with an `I` prefix.                                 |
| `rules/interface-no-type-alias`                        | Disallow type aliases in `/interfaces` files.                                           |
| `rules/type-name-pascal-case`                          | Require type alias names in `/types` to use PascalCase.                                 |
| `rules/type-filename-matches-name`                     | Require type file names to match type alias names.                                      |
| `rules/type-one-per-file`                              | Require exactly one type alias or interface per type file.                              |
| `rules/type-require-default-export`                    | Require type aliases in `/types` to be default exported.                                |
| `rules/type-prefer-interface`                          | Prefer interfaces over type aliases that combine object types (warning).                |
| `rules/method-name-camel-case`                         | Require method names to use camelCase.                                                  |
| `rules/method-one-per-file`                            | Require method files to contain only one top-level method.                              |
| `rules/method-require-default-export`                  | Require method files to default export their top-level method.                          |
| `rules/method-options-interface`                       | Allow `Options` interfaces only when local or imported from `/types` in method files.   |
| `rules/method-outside-components-function-declaration` | Require methods outside components to use function declarations.                        |
| `rules/method-inside-components-arrow-function`        | Require methods declared inside components to use arrow functions.                      |
| `rules/constant-naming-convention`                     | Require readonly constant names to use UPPERCASE_SNAKE_CASE.                            |
| `rules/constant-filename-matches-name`                 | Require constant file names to match constant names.                                    |
| `rules/constant-single-object`                         | Require constants files to group values in a single top-level object.                   |
| `rules/constant-require-default-export`                | Require constants files to default export their constants object.                       |
| `rules/constant-no-mutable-state`                      | Disallow `let`, `var`, `Map`, `Set`, setters and mutations in constants files.          |
| `rules/class-name-pascal-case`                         | Require class names to use PascalCase.                                                  |
| `rules/class-filename-matches-name`                    | Require class file names to match class names.                                          |
| `rules/class-one-per-file`                             | Require class files to contain only one top-level class.                                |
| `rules/class-require-default-export`                   | Require class files to default export their named class.                                |
| `rules/hook-naming-convention`                         | Require hook names to start with `use`.                                                 |
| `rules/hook-filename-matches-name`                     | Require hook file names to match hook names.                                            |
| `rules/hook-one-per-file`                              | Require hook files to contain only one top-level hook.                                  |
| `rules/hook-require-default-export`                    | Require hook files to default export their top-level hook.                              |
| `rules/hook-default-export-function-declaration`       | Require default exported hooks to be named function declarations.                       |
| `rules/hook-options-interface`                         | Allow `Options` interfaces only when local or imported from `/types` in hook files.     |
