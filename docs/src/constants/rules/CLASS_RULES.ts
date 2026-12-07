import type RuleCategory from '@/interfaces/rules/RuleCategory'

const CLASS_RULES: RuleCategory = {
  slug: 'classes',
  title: 'Classes',
  folder: 'src/classes',
  description: 'One class per file for state that changes over time.',
  rules: [
    {
      id: 'class-name-pascal-case',
      severity: 'error',
      description: 'Flags class names that are not PascalCase.',
      reason: 'Classes read like the types they create.',
      example: {
        previousFilename: 'src/classes/clockStore.ts',
        filename: 'src/classes/ClockStore.ts',
        language: 'ts',
        code: `
-export default class clockStore {
+export default class ClockStore {
   now = 0
 }
`
      }
    },
    {
      id: 'class-filename-matches-name',
      severity: 'error',
      description: 'Flags classes whose name differs from the file name.',
      reason: 'The file name and the import name stay identical everywhere.',
      example: {
        filename: 'src/classes/ClockStore.ts',
        language: 'ts',
        code: `
-export default class TimeStore {
+export default class ClockStore {
   now = 0
 }
`
      }
    },
    {
      id: 'class-one-per-file',
      severity: 'error',
      description: 'Flags every top-level class after the first one in a file.',
      reason: 'Each class gets its own file and its own import.',
      example: {
        filename: 'src/classes/ClockStore.ts',
        language: 'ts',
        code: `
-class Listener {
-  active = true
-}
-
 export default class ClockStore {
-  listener = new Listener()
+  listeners = new Set<() => void>()
 }
`
      }
    },
    {
      id: 'class-require-default-export',
      severity: 'error',
      description: 'Flags class files without a default exported named class.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/classes/NotFoundError.ts',
        language: 'ts',
        code: `
-export class NotFoundError extends Error {
+export default class NotFoundError extends Error {
   status = 404
 }
`
      }
    }
  ]
}

export default CLASS_RULES
