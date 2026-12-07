import type CodeLanguage from '@/types/CodeLanguage'

export default interface CodeFence {
  code: string
  language: CodeLanguage
  filename?: string
}
