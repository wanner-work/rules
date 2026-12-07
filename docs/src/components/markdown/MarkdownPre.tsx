import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'
import CodeBlock from '@/components/code/CodeBlock'
import getCodeFence from '@/methods/markdown/getCodeFence'

interface Props extends ComponentProps<'pre'>, ExtraProps {}

export default function MarkdownPre({ node }: Props) {
  const fence = getCodeFence(node)

  return (
    <div className="mt-6">
      <CodeBlock
        code={fence.code}
        language={fence.language}
        filename={fence.filename}
        copyable
      />
    </div>
  )
}
