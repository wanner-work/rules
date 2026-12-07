import SITE from '@/constants/SITE'
import type PackageInfo from '@/interfaces/packages/PackageInfo'

const PACKAGES: { list: PackageInfo[] } = {
  list: [
    {
      name: '@wanner.work/oxlint-rules',
      description:
        'oxlint rules that enforce where code lives and how it is shaped.',
      install: 'pnpm add -D @wanner.work/oxlint-rules oxlint oxlint-tsgolint',
      configFilename: 'oxlint.config.ts',
      config: `import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules({
  // your oxlint config
})`,
      enforces: [
        'One component, method, hook, interface or constant per file',
        'Default exports named like the file',
        'Components as function declarations with a local `interface Props`',
        '`interface` over `type`, no floating promises, type-aware',
        '28 folder-scoped rules: they only fire where they apply'
      ],
      npmUrl: 'https://www.npmjs.com/package/@wanner.work/oxlint-rules',
      sourceUrl: `${SITE.github}/tree/main/packages/oxlint-rules`
    },
    {
      name: '@wanner.work/oxfmt-rules',
      description: 'oxfmt defaults that format every file the same way.',
      install: 'pnpm add -D @wanner.work/oxfmt-rules oxfmt',
      configFilename: 'oxfmt.config.ts',
      config: `import { defineConfigWithRules } from '@wanner.work/oxfmt-rules'

export default defineConfigWithRules({
  // your oxfmt config
})`,
      enforces: [
        'No semicolons, single quotes, no trailing commas',
        'Print width 80',
        'Sorted imports, styles last',
        'Sorted `package.json`',
        'Your config is merged on top of the defaults'
      ],
      npmUrl: 'https://www.npmjs.com/package/@wanner.work/oxfmt-rules',
      sourceUrl: `${SITE.github}/tree/main/packages/oxfmt-rules`
    }
  ]
}

export default PACKAGES
