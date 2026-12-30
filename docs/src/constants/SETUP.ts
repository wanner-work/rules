const SETUP = {
  install:
    'pnpm add -D @wanner.work/oxlint-rules oxlint tsrs @wanner.work/oxfmt-rules oxfmt',
  download: 'curl -o CODESTYLE.md https://rules.wanner.work/CODESTYLE.md',
  agents: `## Codestyle

Read and follow CODESTYLE.md before writing or changing code.`,
  scripts: `{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix",
    "format": "oxfmt",
    "format:check": "oxfmt --check"
  }
}`,
  prompt: `Set up wanner.work rules in this project.

1. Detect the package manager from the lockfile (pnpm, npm, yarn or bun) and use it for every command.
2. Install as dev dependencies: @wanner.work/oxlint-rules oxlint tsrs @wanner.work/oxfmt-rules oxfmt. Use Oxlint 1.92 or later for tsrs support.
3. Create oxlint.config.ts:

   import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

   export default defineConfigWithRules()

   If the project uses Tailwind CSS v4, also install @shadcn/lint and use defineConfigWithRules({}, { shadcn: true }).

4. Create oxfmt.config.ts:

   import { defineConfigWithRules } from '@wanner.work/oxfmt-rules'

   export default defineConfigWithRules()

   If an oxlint or oxfmt config already exists, merge its settings into the defineConfigWithRules({ ... }) call. Ask before removing ESLint or Prettier configs.
5. Add these scripts to package.json: "lint": "oxlint", "lint:fix": "oxlint --fix", "format": "oxfmt", "format:check": "oxfmt --check"
6. Download https://rules.wanner.work/CODESTYLE.md to the project root as CODESTYLE.md.
7. Add this section to AGENTS.md (create the file if it is missing; also add it to CLAUDE.md if that file exists):

   ## Codestyle

   Read and follow CODESTYLE.md before writing or changing code.

8. Run lint and format. Fix what you can and report the remaining violations. Do not disable rules to make them pass.`
}

export default SETUP
