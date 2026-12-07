import SETUP from '@/constants/SETUP'
import type Step from '@/interfaces/landing/Step'

const HOW_IT_WORKS: { steps: Step[] } = {
  steps: [
    {
      name: 'oxlint-rules',
      description: 'Enforces structure: where code lives and how it is shaped.',
      code: 'pnpm add -D @wanner.work/oxlint-rules oxlint oxlint-tsgolint',
      language: 'bash'
    },
    {
      name: 'oxfmt-rules',
      description: 'Formats every file the same way.',
      code: 'pnpm add -D @wanner.work/oxfmt-rules oxfmt',
      language: 'bash'
    },
    {
      name: 'CODESTYLE.md',
      description: 'Tells your agent the conventions before it writes code.',
      code: SETUP.download,
      language: 'bash'
    }
  ]
}

export default HOW_IT_WORKS
