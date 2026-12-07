import type CodeLanguage from '@/types/CodeLanguage'

export default interface CodeExample {
  filename: string
  previousFilename?: string
  language: CodeLanguage
  code: string
}
