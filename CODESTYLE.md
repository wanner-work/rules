# Codestyle

The single codestyle reference for humans and coding agents in projects that
use [`@wanner.work/oxlint-rules`](https://www.npmjs.com/package/@wanner.work/oxlint-rules)
and [`@wanner.work/oxfmt-rules`](https://www.npmjs.com/package/@wanner.work/oxfmt-rules).
Follow it when writing or editing code; lint and format must pass before you
finish.

Rule ids in backticks (e.g. `component-props-interface`) are lint-enforced as
`rules/<id>`. Everything marked **Convention** is not checked by a linter, but
is still required.

## Quick reference

- [ ] TypeScript + React code lives in `src/`, one folder per kind of file.
- [ ] One thing per file, default-exported, file name = exported name.
- [ ] Components: `src/components/PascalName.tsx`,
      `export default function PascalName`, local non-exported
      `interface Props` above it.
- [ ] Functions inside components are arrow functions; everywhere else use
      function declarations.
- [ ] Methods: `src/methods/camelName.ts`, `export default function camelName`.
- [ ] Hooks: `src/hooks/useName.ts`, `export default function useName`.
- [ ] Interfaces: `src/interfaces/PascalName.ts`,
      `export default interface PascalName`, no `I` prefix.
- [ ] Constants: `src/constants/UPPER_SNAKE.ts`, one plain object literal,
      default-exported, no `as const`.
- [ ] `Options` interfaces stay local or are imported from `src/types/`.
- [ ] Object shapes use `interface`, never `type`.
- [ ] Every promise is awaited, returned or explicitly handled.
- [ ] No unused variables or imports.
- [ ] Formatting: no semicolons, single quotes, no trailing commas, 80 columns.
- [ ] Folder names lowercase; stylesheets only in `src/styles/`.
- [ ] Run lint and format, fix every error. Never disable a rule to silence it.

## Folder structure

```text
/
├── src/
│   ├── components/      # React components (.tsx)
│   │   └── ui/          # optional: generated shadcn/ui primitives, stays flat
│   ├── methods/         # standalone, reusable functions
│   ├── hooks/           # React hooks
│   ├── contexts/        # shared React context objects
│   ├── interfaces/      # standalone interfaces
│   ├── types/           # shared types, generic types, Options interfaces
│   ├── constants/       # grouped readonly constants
│   ├── enums/           # TypeScript enums
│   ├── classes/         # plain TypeScript classes
│   ├── styles/          # all stylesheets
│   ├── lib/             # third-party / vendored code (ignore it)
│   ├── app/             # optional: Next.js App Router
│   └── routes/          # optional: React Router / TanStack Router
├── AGENTS.md
├── CODESTYLE.md
├── oxfmt.config.ts
└── oxlint.config.ts
```

- **Enforced:** rules are folder-scoped. They match a path segment
  (`/components/`, `/methods/`, `/hooks/`, `/interfaces/`, `/types/`,
  `/constants/`) at any depth, including subfolders.
- **Convention:** all `.ts` / `.tsx` code lives under `src/`. Only create the
  folders you need.
- **Convention:** folder names are lowercase (letters, digits, hyphens).
- **Convention:** stylesheets (`.css`, `.scss`, ...) live only in
  `src/styles/`. No co-located styles.
- **Convention:** in non-trivial projects, group files into subfolders by
  feature or domain (`src/components/auth/LoginForm.tsx`,
  `src/methods/user/createUser.ts`). Nest as deep as useful. Do not dump
  everything flat. `src/components/ui/` stays flat (CLI-managed).
- **Convention:** the package does not ignore anything by itself. Exclude
  `src/lib/` (and `src/components/ui/` if you use shadcn/ui, whose generated
  files use named exports) via `ignorePatterns` in `oxlint.config.ts`.

## Components

Applies to `.tsx` / `.jsx` files in `/components/`.

- `component-file-extension`: every file in `/components/` must be `.tsx`
  (or `.jsx`). Put helpers in `src/methods/`, types in `src/interfaces/`.
- `component-naming-convention`: the default export name starts with an
  uppercase letter and matches the file name.
- `component-require-default-export`: the file must have a default export.
- `component-default-export-function-declaration`: the default export is a
  function declaration, not an arrow function or function expression.
- `component-one-per-file`: one component per file. Every uppercase-named
  function counts as a component.
- `component-props-interface`: if the component takes props, type them with
  a local, non-exported `interface Props` declared above the default export.
  `type Props` and any other interface name are errors. An imported props type
  is also allowed.
- `component-outside-components-folder` (**warning**): uppercase-named
  functions (components) belong in `/components/`. Framework route files in
  `src/app/` or `src/routes/` may trigger it; keep their logic in components.
- `method-inside-components-arrow-function`: functions declared inside the
  component body are arrow functions.

```tsx
// src/components/ProfileCard.tsx (Do)
interface Props {
  name: string
  onSelect: (name: string) => void
}

export default function ProfileCard({ name, onSelect }: Props) {
  const handleClick = () => {
    onSelect(name)
  }

  return <button onClick={handleClick}>{name}</button>
}
```

```tsx
// src/components/profileCard.tsx (Don't)
export type Props = { name: string }

const profileCard = ({ name }: Props) => {
  function handleClick() {
    console.log(name)
  }

  return <button onClick={handleClick}>{name}</button>
}

function Avatar() {
  return <img />
}

export default profileCard
```

## Methods

Applies to `.ts` / `.tsx` files in `/methods/`.

- `method-name-camel-case`: top-level function names are camelCase (no
  leading capital, no underscores).
- `method-one-per-file`: one top-level function per file.
- `method-require-default-export`: the function is the default export.
- `method-outside-components-function-declaration`: use function
  declarations. Top-level arrow functions and function expressions, including
  `export default () => {}`, are errors.
- `method-options-interface`: an `Options` interface is declared locally or
  imported from a `/types/` path, and is never exported from the method file.
- **Convention:** the file name matches the function name
  (`createUser.ts` → `createUser`).

```ts
// src/methods/buildRequest.ts (Do)
interface Options {
  includeMetadata: boolean
}

export default function buildRequest(id: string, options: Options) {
  return options.includeMetadata ? `${id}:meta` : id
}
```

```ts
// src/methods/buildRequest.ts (Don't)
export interface Options {
  includeMetadata: boolean
}

const buildRequest = (id: string, options: Options) => {
  return options.includeMetadata ? `${id}:meta` : id
}

export const BuildRequestHelper = () => {}

export default buildRequest
```

## Hooks

Applies to `.ts` / `.tsx` files in `/hooks/`.

- `hook-naming-convention`: the hook name starts with `use`.
- `hook-filename-matches-name`: the file name matches the hook name.
- `hook-one-per-file`: one top-level hook per file.
- `hook-require-default-export`: the hook is the default export.
- `hook-default-export-function-declaration`: the default export is a named
  function declaration, not an arrow function or function expression.
- `hook-options-interface`: same as `method-options-interface`: `Options` is
  local or imported from `/types/`, never exported from the hook file.

```ts
// src/hooks/useViewport.ts (Do)
import { useState } from 'react'

export default function useViewport() {
  const [width] = useState(window.innerWidth)

  return { width }
}
```

```ts
// src/hooks/viewport.ts (Don't)
const viewport = () => {
  return { width: window.innerWidth }
}

export default viewport
```

## Interfaces

Applies to `.ts` / `.tsx` files in `/interfaces/` **and** `/types/`.

- `interface-name-pascal-case`: interface names are PascalCase.
- `interface-filename-matches-name`: the file name matches the interface name.
- `interface-one-per-file`: one interface per file.
- `interface-require-default-export`: the interface is the default export.
- `interface-no-i-prefix`: no `I` prefix (`UserProfile`, not `IUserProfile`).

```ts
// src/interfaces/UserProfile.ts (Do)
export default interface UserProfile {
  id: string
  name: string
}
```

```ts
// src/interfaces/user.ts (Don't)
export interface IUserProfile {
  id: string
}

export interface IUserSettings {
  theme: string
}
```

## Constants

Applies to `.ts` / `.tsx` files in `/constants/`.

- `constant-single-object`: the default-exported constant is a single plain
  object literal. Primitives, `as const` and `satisfies` are errors.
- `constant-naming-convention`: its name is `UPPER_SNAKE_CASE`.
- `constant-filename-matches-name`: the file name matches its name.
- `constant-require-default-export`: it is the default export.
- Non-exported helper constants used to build the object are allowed. No
  named exports (`export const`) in constant files.

```ts
// src/constants/API.ts (Do)
const API = {
  path: '/api/v1/',
  port: 4000
}

export default API
```

```ts
// src/constants/api.ts (Don't)
const apiConfig = {
  path: '/api/v1/',
  port: 4000
} as const

export default apiConfig
```

## Other enforced rules

Enabled by `defineConfigWithRules` in addition to the rules above:

- `func-style` (`declaration`, arrows allowed): declare named functions with
  `function name() {}`, not `const name = function () {}`.
- `typescript/consistent-type-definitions`: use `interface` for object
  shapes. Keep `type` for unions, intersections, tuples and mapped types.
- `typescript/no-floating-promises`: `await`, `return` or `.catch()` every
  promise; mark intentional fire-and-forget with `void`.
- `no-unused-vars`: no unused variables, parameters or imports. Delete them,
  do not prefix them to hide them.

Plugins `import`, `eslint`, `typescript`, `react`, `unicorn` and `oxc` are on,
with type-aware linting and type checking enabled, so type errors fail lint.

## Formatting

Handled by oxfmt with `@wanner.work/oxfmt-rules`. Never format by hand against
it; run the formatter.

- `printWidth: 80`
- `semi: false`
- `singleQuote: true`
- `trailingComma: 'none'`
- `sortPackageJson: true`
- `sortImports`, no blank lines between groups, in this order:
  1. builtin (`node:fs`)
  2. external (`react`)
  3. internal, subpath (`@/...`, `#...`)
  4. parent, sibling, index (`../`, `./`)
  5. unknown
  6. one blank line, then stylesheets

```tsx
// src/components/Application.tsx
import { useState } from 'react'
import useViewport from '../hooks/useViewport'
import ProfileCard from './ProfileCard'

import '../styles/application.css'

export default function Application() {
  const { width } = useViewport()
  const [name, setName] = useState('Ada')

  return <ProfileCard name={`${name} (${width}px)`} onSelect={setName} />
}
```

## Before you finish

1. Run the lint script (`oxlint`, usually `pnpm lint`) and fix every error and
   warning you introduced.
2. Run the format script (`oxfmt`, usually `pnpm format`).
3. Never add `oxlint-disable` comments, turn rules off in `oxlint.config.ts`,
   or override formatter options to make a check pass. Change the code
   instead.
4. If a rule seems impossible to satisfy, stop and ask.
