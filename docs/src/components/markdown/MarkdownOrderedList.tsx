import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'ol'>, ExtraProps {}

export default function MarkdownOrderedList({ children }: Props) {
  return (
    <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 marker:font-mono marker:text-sm marker:text-muted *:pl-1">
      {children}
    </ol>
  )
}
