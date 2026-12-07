import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules(
  {
    categories: {
      correctness: 'error'
    },
    ignorePatterns: ['dist', 'src/routeTree.gen.ts'],
    settings: {
      shadcn: {
        componentImports: ['^@/components/']
      }
    },
    rules: {
      // Stricter than the shadcn preset: no layout exceptions on components.
      'shadcn/no-restyle': 'error',
      'shadcn/no-arbitrary-values': 'error'
    }
  },
  { shadcn: true }
)
