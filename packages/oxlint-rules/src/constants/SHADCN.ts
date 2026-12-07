import type { OxlintConfig } from 'oxlint'

const SHADCN: {
  plugin: string
  rules: OxlintConfig['rules']
  overrides: OxlintConfig['overrides']
} = {
  plugin: '@shadcn/lint',
  rules: {
    'shadcn/no-restyle': ['error', { allow: ['layout'] }],
    'shadcn/no-raw-colors': 'error',
    'shadcn/no-arbitrary-values': ['error', { allow: ['layout'] }],
    'shadcn/no-inline-styles': 'error',
    'shadcn/no-unknown-classes': 'error',
    'shadcn/require-static-classes': 'error'
  },
  overrides: [
    {
      // Design-system primitives style their own internals.
      files: ['**/components/ui/**'],
      rules: {
        'shadcn/no-restyle': 'off',
        'shadcn/no-arbitrary-values': 'off',
        'shadcn/require-static-classes': 'off'
      }
    }
  ]
}

export default SHADCN
