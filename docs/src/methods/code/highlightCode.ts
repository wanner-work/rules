import getHighlighter from '@/methods/code/getHighlighter'
import parseCode from '@/methods/code/parseCode'
import type CodeLanguage from '@/types/CodeLanguage'

export default async function highlightCode(
  code: string,
  language: CodeLanguage,
  diff: boolean
): Promise<string> {
  const highlighter = await getHighlighter()
  const lines = parseCode(code, diff)

  return highlighter.codeToHtml(lines.map((line) => line.text).join('\n'), {
    lang: language,
    themes: {
      light: 'vitesse-light',
      dark: 'vitesse-dark'
    },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          delete node.properties.style
          delete node.properties.tabindex
        },
        line(node, line) {
          const type = lines[line - 1]?.type ?? 'context'

          node.properties.dataLine = ''

          if (type !== 'context') {
            node.properties.dataDiff = type
          }
        }
      }
    ]
  })
}
