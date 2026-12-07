import type CodeLine from '@/interfaces/code/CodeLine'

export default function parseCode(code: string, diff: boolean): CodeLine[] {
  const lines = code.replace(/^\n+|\n+$/g, '').split('\n')

  if (!diff) {
    return lines.map((text) => ({ type: 'context', text }))
  }

  return lines.map((line) => {
    const marker = line.charAt(0)
    const text = line.slice(1)

    if (marker === '-') {
      return { type: 'removed', text }
    }

    if (marker === '+') {
      return { type: 'added', text }
    }

    return { type: 'context', text }
  })
}
