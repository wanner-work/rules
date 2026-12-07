import type RuleCategory from '@/interfaces/rules/RuleCategory'

const CONSTANT_RULES: RuleCategory = {
  slug: 'constants',
  title: 'Constants',
  folder: 'src/constants',
  description: 'Related values grouped in one named object.',
  rules: [
    {
      id: 'constant-naming-convention',
      severity: 'error',
      description: 'Flags constant names that are not `UPPER_SNAKE_CASE`.',
      reason: 'Constants are recognisable wherever they are used.',
      example: {
        previousFilename: 'src/constants/apiConfig.ts',
        filename: 'src/constants/API_CONFIG.ts',
        language: 'ts',
        code: `
-const apiConfig = {
+const API_CONFIG = {
   path: '/api/v1/',
   port: 4000
 }
 
-export default apiConfig
+export default API_CONFIG
`
      }
    },
    {
      id: 'constant-single-object',
      severity: 'error',
      description:
        'Flags primitive constants and files with more than one top-level object.',
      reason: 'Related values stay together behind one import.',
      example: {
        filename: 'src/constants/API.ts',
        language: 'ts',
        code: `
-const API_PATH = '/api/v1/'
-const API_PORT = 4000
+const API = {
+  path: '/api/v1/',
+  port: 4000
+}
 
-export default API_PATH
+export default API
`
      }
    },
    {
      id: 'constant-filename-matches-name',
      severity: 'error',
      description: 'Flags constants whose name differs from the file name.',
      reason: 'The file name and the import name stay identical everywhere.',
      example: {
        filename: 'src/constants/API.ts',
        language: 'ts',
        code: `
-const API_CONFIG = {
+const API = {
   path: '/api/v1/'
 }
 
-export default API_CONFIG
+export default API
`
      }
    },
    {
      id: 'constant-require-default-export',
      severity: 'error',
      description: 'Flags constant files without a default export.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/constants/API.ts',
        language: 'ts',
        code: `
 const API = {
   path: '/api/v1/'
 }
 
-export { API }
+export default API
`
      }
    }
  ]
}

export default CONSTANT_RULES
