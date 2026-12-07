import type RuleCategory from '@/interfaces/rules/RuleCategory'

const METHOD_RULES: RuleCategory = {
  slug: 'methods',
  title: 'Methods',
  folder: 'src/methods',
  description: 'Reusable logic as named, default-exported functions.',
  rules: [
    {
      id: 'method-name-camel-case',
      severity: 'error',
      description: 'Flags top-level method names that are not camelCase.',
      reason: 'PascalCase is reserved for components and interfaces.',
      example: {
        previousFilename: 'src/methods/GetRandomNumber.ts',
        filename: 'src/methods/getRandomNumber.ts',
        language: 'ts',
        code: `
-export default function GetRandomNumber() {
+export default function getRandomNumber() {
   return 4
 }
`
      }
    },
    {
      id: 'method-one-per-file',
      severity: 'error',
      description:
        'Flags every top-level method after the first one in a file.',
      reason: 'One method per file is easy to find, test and tree-shake.',
      example: {
        filename: 'src/methods/parseValue.ts',
        language: 'ts',
        code: `
 export default function parseValue() {
   return 'value'
 }
-
-function formatValue() {
-  return 'formatted'
-}
`
      }
    },
    {
      id: 'method-require-default-export',
      severity: 'error',
      description: 'Flags method files without a default export.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/methods/loadConfig.ts',
        language: 'ts',
        code: `
-function loadConfig() {
+export default function loadConfig() {
   return { env: 'dev' }
 }
-
-export { loadConfig }
`
      }
    },
    {
      id: 'method-options-interface',
      severity: 'error',
      description:
        'Flags exported `Options` interfaces and `Options` imported from outside `src/types`.',
      reason:
        'Options belong to their method. Shared ones live in `src/types`.',
      example: {
        filename: 'src/methods/buildRequest.ts',
        language: 'ts',
        code: `
-export interface Options {
+interface Options {
   includeMetadata: boolean
 }
 
 export default function buildRequest(id: string, options: Options) {
   return options.includeMetadata ? \`\${id}:meta\` : id
 }
`
      }
    },
    {
      id: 'method-outside-components-function-declaration',
      severity: 'error',
      description:
        'Flags arrow functions and function expressions as top-level methods.',
      reason: 'Top-level units are named, hoisted declarations.',
      example: {
        filename: 'src/methods/buildQuery.ts',
        language: 'ts',
        code: `
-const buildQuery = () => {
+export default function buildQuery() {
   return 'SELECT 1'
 }
-
-export default buildQuery
`
      }
    },
    {
      id: 'method-inside-components-arrow-function',
      severity: 'error',
      description: 'Flags function declarations nested inside components.',
      reason: 'Declarations mark top-level units. Arrows mark local handlers.',
      example: {
        filename: 'src/components/UserActions.tsx',
        language: 'tsx',
        code: `
 export default function UserActions() {
-  function handleClick() {
+  const handleClick = () => {
     console.log('clicked')
   }
 
   return <button onClick={handleClick}>Save</button>
 }
`
      }
    }
  ]
}

export default METHOD_RULES
