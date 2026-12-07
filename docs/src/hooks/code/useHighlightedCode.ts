import { useEffect, useState } from 'react'
import highlightCode from '@/methods/code/highlightCode'
import type CodeLanguage from '@/types/CodeLanguage'

export default function useHighlightedCode(
  code: string,
  language: CodeLanguage,
  diff: boolean
): string | null {
  const [result, setResult] = useState<{ code: string; html: string } | null>(
    null
  )

  useEffect(() => {
    let isActive = true

    highlightCode(code, language, diff).then(
      (html) => {
        if (isActive) {
          setResult({ code, html })
        }
      },
      () => setResult(null)
    )

    return () => {
      isActive = false
    }
  }, [code, language, diff])

  return result?.code === code ? result.html : null
}
