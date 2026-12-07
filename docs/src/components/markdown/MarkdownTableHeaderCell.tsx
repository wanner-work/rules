import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'th'>, ExtraProps {}

export default function MarkdownTableHeaderCell({ children }: Props) {
  return (
    <th className="border border-border bg-surface px-3 py-2 font-medium">
      {children}
    </th>
  )
}
