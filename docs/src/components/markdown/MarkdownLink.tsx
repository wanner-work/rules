import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'a'>, ExtraProps {}

export default function MarkdownLink({ href, children }: Props) {
  return (
    <a href={href} className="text-accent hover:underline">
      {children}
    </a>
  )
}
