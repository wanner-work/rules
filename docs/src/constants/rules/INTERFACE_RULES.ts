import type RuleCategory from '@/interfaces/rules/RuleCategory'

const INTERFACE_RULES: RuleCategory = {
  slug: 'interfaces',
  title: 'Interfaces',
  folder: 'src/interfaces',
  description: 'One shared interface per file, named like the file.',
  rules: [
    {
      id: 'interface-name-pascal-case',
      severity: 'error',
      description: 'Flags interface names that are not PascalCase.',
      reason: 'Types read differently from values at a glance.',
      example: {
        previousFilename: 'src/interfaces/userData.ts',
        filename: 'src/interfaces/UserData.ts',
        language: 'ts',
        code: `
-export default interface userData {
+export default interface UserData {
   id: string
 }
`
      }
    },
    {
      id: 'interface-filename-matches-name',
      severity: 'error',
      description: 'Flags interfaces whose name differs from the file name.',
      reason: 'The file name and the import name stay identical everywhere.',
      example: {
        filename: 'src/interfaces/CustomerProfile.ts',
        language: 'ts',
        code: `
-export default interface CustomerRecord {
+export default interface CustomerProfile {
   customerId: string
 }
`
      }
    },
    {
      id: 'interface-one-per-file',
      severity: 'error',
      description: 'Flags every interface after the first one in a file.',
      reason: 'One type per file keeps the file name contract enforceable.',
      example: {
        filename: 'src/interfaces/BillingAddress.ts',
        language: 'ts',
        code: `
 export default interface BillingAddress {
   street: string
 }
-
-interface ShippingAddress {
-  street: string
-}
`
      }
    },
    {
      id: 'interface-require-default-export',
      severity: 'error',
      description: 'Flags interface files without a default export.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/interfaces/InvoiceData.ts',
        language: 'ts',
        code: `
-export interface InvoiceData {
+export default interface InvoiceData {
   invoiceId: string
 }
`
      }
    },
    {
      id: 'interface-no-i-prefix',
      severity: 'error',
      description: 'Flags interface names with an `I` prefix, like `IUser`.',
      reason: 'The name describes the data, not the kind of declaration.',
      example: {
        previousFilename: 'src/interfaces/IUserProfile.ts',
        filename: 'src/interfaces/UserProfile.ts',
        language: 'ts',
        code: `
-export default interface IUserProfile {
+export default interface UserProfile {
   name: string
 }
`
      }
    },
    {
      id: 'interface-no-type-alias',
      severity: 'error',
      description: 'Flags `type` aliases inside `src/interfaces`.',
      reason: 'The interfaces folder holds interfaces. Unions go to types.',
      example: {
        filename: 'src/interfaces/UserProfile.ts',
        language: 'ts',
        code: `
-type Role = 'admin' | 'member'
+import type UserRole from '@/types/UserRole'
 
 export default interface UserProfile {
   id: string
-  role: Role
+  role: UserRole
 }
`
      }
    }
  ]
}

export default INTERFACE_RULES
