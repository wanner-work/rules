import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'blockquote'>, ExtraProps {}

export default function MarkdownBlockquote({ children }: Props) {
  return (
    <blockquote className="mt-6 border-l-2 border-border pl-4 text-muted">
      {children}
    </blockquote>
  )
}
