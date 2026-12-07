import type CodeFence from '@/interfaces/markdown/CodeFence'
import getNodeText from '@/methods/markdown/getNodeText'
import type CodeLanguage from '@/types/CodeLanguage'
import type MarkdownNode from '@/types/MarkdownNode'

const LANGUAGES: Record<string, CodeLanguage> = {
  ts: 'ts',
  typescript: 'ts',
  tsx: 'tsx',
  json: 'json',
  bash: 'bash',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  md: 'markdown',
  markdown: 'markdown'
}

export default function getCodeFence(
  node: MarkdownNode | undefined
): CodeFence {
  const code = node?.children.find((child) => child.type === 'element')
  const classNames =
    code?.type === 'element' && Array.isArray(code.properties.className)
      ? code.properties.className
      : []
  const name = classNames
    .map(String)
    .find((className) => className.startsWith('language-'))
    ?.slice('language-'.length)
  const language = (name && LANGUAGES[name]) || 'text'
  const text = code ? getNodeText(code).replace(/\n$/, '') : ''
  const [firstLine = '', ...lines] = text.split('\n')
  const filename = /^\/\/\s+(\S+\.\w+.*)$/.exec(firstLine)?.[1]

  if (filename && language !== 'text') {
    return { code: lines.join('\n'), language, filename }
  }

  return { code: text, language }
}
