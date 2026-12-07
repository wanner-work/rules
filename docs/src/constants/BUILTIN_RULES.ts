import type BuiltinRule from '@/interfaces/rules/BuiltinRule'

const BUILTIN_RULES: { list: BuiltinRule[] } = {
  list: [
    {
      id: 'func-style',
      description: 'Top-level functions are declarations. Arrows are fine.'
    },
    {
      id: 'typescript/consistent-type-definitions',
      description: '`interface` over `type` for object shapes.'
    },
    {
      id: 'typescript/no-floating-promises',
      description: 'Every promise is awaited, returned or handled.'
    },
    {
      id: 'no-unused-vars',
      description: 'Unused imports are removed on `--fix`.'
    }
  ]
}

export default BUILTIN_RULES
