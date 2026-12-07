import type RuleCategory from '@/interfaces/rules/RuleCategory'

const TYPE_RULES: RuleCategory = {
  slug: 'types',
  title: 'Types',
  folder: 'src/types',
  description: 'Only what an interface cannot express. Interfaces come first.',
  rules: [
    {
      id: 'type-name-pascal-case',
      severity: 'error',
      description: 'Flags type names that are not PascalCase.',
      reason: 'Types read differently from values at a glance.',
      example: {
        previousFilename: 'src/types/userRole.ts',
        filename: 'src/types/UserRole.ts',
        language: 'ts',
        code: `
-type userRole = 'admin' | 'member'
+type UserRole = 'admin' | 'member'
 
-export type { userRole as default }
+export type { UserRole as default }
`
      }
    },
    {
      id: 'type-filename-matches-name',
      severity: 'error',
      description: 'Flags types whose name differs from the file name.',
      reason: 'The file name and the import name stay identical everywhere.',
      example: {
        filename: 'src/types/UserRole.ts',
        language: 'ts',
        code: `
-type Role = 'admin' | 'member'
+type UserRole = 'admin' | 'member'
 
-export type { Role as default }
+export type { UserRole as default }
`
      }
    },
    {
      id: 'type-one-per-file',
      severity: 'error',
      description:
        'Flags every declaration after the first one in a type file.',
      reason: 'One type per file keeps the file name contract enforceable.',
      example: {
        filename: 'src/types/UserRole.ts',
        language: 'ts',
        code: `
 type UserRole = 'admin' | 'member'
-
-type UserStatus = 'active' | 'blocked'
 
 export type { UserRole as default }
`
      }
    },
    {
      id: 'type-require-default-export',
      severity: 'error',
      description: 'Flags type files without a default export.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/types/UserRole.ts',
        language: 'ts',
        code: `
-export type UserRole = 'admin' | 'member'
+type UserRole = 'admin' | 'member'
+
+export type { UserRole as default }
`
      }
    },
    {
      id: 'type-prefer-interface',
      severity: 'warn',
      description:
        'Flags type aliases that only combine or reshape object types, in any folder.',
      reason: 'An interface that extends says the same and stays an interface.',
      example: {
        previousFilename: 'src/types/UserPreview.ts',
        filename: 'src/interfaces/UserPreview.ts',
        language: 'ts',
        code: `
-type UserPreview = Pick<UserProfile, 'id'> & { avatar: string }
-
-export type { UserPreview as default }
+export default interface UserPreview extends Pick<UserProfile, 'id'> {
+  avatar: string
+}
`
      }
    }
  ]
}

export default TYPE_RULES
