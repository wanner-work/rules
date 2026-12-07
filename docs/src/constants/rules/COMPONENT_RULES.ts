import type RuleCategory from '@/interfaces/rules/RuleCategory'

const COMPONENT_RULES: RuleCategory = {
  slug: 'components',
  title: 'Components',
  folder: 'src/components',
  description: 'One component per file, shaped the same way every time.',
  rules: [
    {
      id: 'component-naming-convention',
      severity: 'error',
      description:
        'Flags a default export that is not PascalCase or does not match the file name.',
      reason: 'The file name and the import name stay identical everywhere.',
      example: {
        filename: 'src/components/ProfileCard.tsx',
        language: 'tsx',
        code: `
-export default function profileCard() {
+export default function ProfileCard() {
   return <section>Profile</section>
 }
`
      }
    },
    {
      id: 'component-one-per-file',
      severity: 'error',
      description: 'Flags every component after the first one in a file.',
      reason: 'Move it to its own file. One file, one component, easy to find.',
      example: {
        filename: 'src/components/MainWidget.tsx',
        language: 'tsx',
        code: `
 export default function MainWidget() {
   return <div>Main</div>
 }
-
-function SecondaryWidget() {
-  return <div>Secondary</div>
-}
`
      }
    },
    {
      id: 'component-require-default-export',
      severity: 'error',
      description: 'Flags component files without a default export.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/components/UserBadge.tsx',
        language: 'tsx',
        code: `
-export function UserBadge() {
+export default function UserBadge() {
   return <span>Badge</span>
 }
`
      }
    },
    {
      id: 'component-default-export-function-declaration',
      severity: 'error',
      description:
        'Flags arrow functions and function expressions as the default export.',
      reason:
        'Declarations are hoisted and keep their name in stack traces and React DevTools.',
      example: {
        filename: 'src/components/OrderSummary.tsx',
        language: 'tsx',
        code: `
-const OrderSummary = () => {
+export default function OrderSummary() {
   return <div>Summary</div>
 }
-
-export default OrderSummary
`
      }
    },
    {
      id: 'component-props-interface',
      severity: 'error',
      description:
        'Flags props that are not a local, unexported `interface Props` declared above the component.',
      reason:
        'Every component reads the same: props first, component second. Shared prop types live in `src/types`.',
      example: {
        filename: 'src/components/GreetingCard.tsx',
        language: 'tsx',
        code: `
-export type Props = {
+interface Props {
   name: string
 }
 
 export default function GreetingCard({ name }: Props) {
   return <h1>{name}</h1>
 }
`
      }
    },
    {
      id: 'component-file-extension',
      severity: 'error',
      description:
        'Flags files in `src/components` that are not `.tsx` or `.jsx`.',
      reason: 'Only components live there. Helpers belong in `src/methods`.',
      example: {
        previousFilename: 'src/components/formatPrice.ts',
        filename: 'src/methods/formatPrice.ts',
        language: 'ts',
        code: `
 export default function formatPrice(value: number) {
   return value.toFixed(2)
 }
`
      }
    },
    {
      id: 'component-outside-components-folder',
      severity: 'warn',
      description: 'Flags components declared outside `src/components`.',
      reason:
        'All components live in one place. A warning, so existing projects can migrate step by step.',
      example: {
        previousFilename: 'src/Button.tsx',
        filename: 'src/components/Button.tsx',
        language: 'tsx',
        code: `
 export default function Button() {
   return <button>Click</button>
 }
`
      }
    }
  ]
}

export default COMPONENT_RULES
