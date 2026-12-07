import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'p'>, ExtraProps {}

export default function MarkdownParagraph({ children }: Props) {
  return <p className="mt-4 leading-7 text-pretty first:mt-0">{children}</p>
}
