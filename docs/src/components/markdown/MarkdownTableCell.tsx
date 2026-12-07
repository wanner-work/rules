import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'td'>, ExtraProps {}

export default function MarkdownTableCell({ children }: Props) {
  return (
    <td className="border border-border px-3 py-2 align-top">{children}</td>
  )
}
