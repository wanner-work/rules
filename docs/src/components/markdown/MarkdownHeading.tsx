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
      className="mt-16 scroll-mt-20 border-t border-border pt-12 text-lg font-semibold tracking-tight"
    >
      <a href={`#${id}`} className="transition-colors hover:text-accent">
        {children}
      </a>
    </h2>
  )
}
