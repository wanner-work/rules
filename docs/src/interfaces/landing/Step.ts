import type CodeLanguage from '@/types/CodeLanguage'

export default interface Step {
  name: string
  description: string
  code: string
  language: CodeLanguage
  filename?: string
}
