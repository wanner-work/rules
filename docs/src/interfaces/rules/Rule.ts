import type CodeExample from '@/interfaces/code/CodeExample'

export default interface Rule {
  id: string
  severity: 'error' | 'warn'
  description: string
  reason: string
  example: CodeExample
}
