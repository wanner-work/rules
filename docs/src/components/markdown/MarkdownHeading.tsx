import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'
import getNodeText from '@/methods/markdown/getNodeText'
import slugify from '@/methods/markdown/slugify'

interface Props extends ComponentProps<'h2'>, ExtraProps {}

export default function MarkdownHeading({ node, children }: Props) {
  const id = node ? slugify(getNodeText(node)) : undefined

  return (
    <h2
      id={id}
      className="mt-12 text-xl font-semibold tracking-tight first:mt-0"
    >
      <a href={`#${id}`} className="transition-colors hover:text-accent">
        {children}
      </a>
    </h2>
  )
}
