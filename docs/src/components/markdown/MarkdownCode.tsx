import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'code'>, ExtraProps {}

export default function MarkdownCode({ children }: Props) {
  return <code className="font-mono text-code">{children}</code>
}
