import type RuleCategory from '@/interfaces/rules/RuleCategory'

const HOOK_RULES: RuleCategory = {
  slug: 'hooks',
  title: 'Hooks',
  folder: 'src/hooks',
  description: 'One hook per file, named like the file.',
  rules: [
    {
      id: 'hook-naming-convention',
      severity: 'error',
      description: 'Flags top-level hook names that do not start with `use`.',
      reason: 'React and its tooling recognise hooks by the `use` prefix.',
      example: {
        previousFilename: 'src/hooks/onlineStatus.ts',
        filename: 'src/hooks/useOnlineStatus.ts',
        language: 'ts',
        code: `
-export default function onlineStatus() {
+export default function useOnlineStatus() {
   return { online: navigator.onLine }
 }
`
      }
    },
    {
      id: 'hook-filename-matches-name',
      severity: 'error',
      description: 'Flags hooks whose name differs from the file name.',
      reason: 'The file name and the import name stay identical everywhere.',
      example: {
        filename: 'src/hooks/useConnectionState.ts',
        language: 'ts',
        code: `
-export default function useNetworkStatus() {
+export default function useConnectionState() {
   return { connected: true }
 }
`
      }
    },
    {
      id: 'hook-one-per-file',
      severity: 'error',
      description: 'Flags every top-level hook after the first one in a file.',
      reason: 'One hook per file is easy to find, test and reuse.',
      example: {
        filename: 'src/hooks/useCurrentUser.ts',
        language: 'ts',
        code: `
 export default function useCurrentUser() {
   return { id: 'u-1' }
 }
-
-function useSessionToken() {
-  return 'token'
-}
`
      }
    },
    {
      id: 'hook-require-default-export',
      severity: 'error',
      description: 'Flags hook files without a default export.',
      reason: 'Every import looks the same and the importer picks the name.',
      example: {
        filename: 'src/hooks/useFeatureToggle.ts',
        language: 'ts',
        code: `
-export function useFeatureToggle() {
+export default function useFeatureToggle() {
   return { enabled: true }
 }
`
      }
    },
    {
      id: 'hook-default-export-function-declaration',
      severity: 'error',
      description:
        'Flags arrow functions and function expressions as the default export.',
      reason:
        'Declarations are hoisted and keep their name in stack traces and React DevTools.',
      example: {
        filename: 'src/hooks/useViewport.ts',
        language: 'ts',
        code: `
-const useViewport = () => {
+export default function useViewport() {
   return { width: window.innerWidth }
 }
-
-export default useViewport
`
      }
    },
    {
      id: 'hook-options-interface',
      severity: 'error',
      description:
        'Flags exported `Options` interfaces and `Options` imported from outside `src/types`.',
      reason: 'Options belong to their hook. Shared ones live in `src/types`.',
      example: {
        filename: 'src/hooks/useNotifications.ts',
        language: 'ts',
        code: `
-import type Options from '@/shared/Options'
+import type Options from '@/types/Options'
 
 export default function useNotifications(options: Options) {
   return { enabled: options.notify }
 }
`
      }
    }
  ]
}

export default HOOK_RULES
