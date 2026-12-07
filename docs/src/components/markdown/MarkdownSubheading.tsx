import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'
import getNodeText from '@/methods/markdown/getNodeText'
import slugify from '@/methods/markdown/slugify'

interface Props extends ComponentProps<'h3'>, ExtraProps {}

export default function MarkdownSubheading({ node, children }: Props) {
  const id = node ? slugify(getNodeText(node)) : undefined

  return (
    <h3
      id={id}
      className="mt-10 scroll-mt-20 font-mono text-base font-medium break-words"
    >
      <a href={`#${id}`} className="group transition-colors hover:text-accent">
        {children}
        <span
          aria-hidden="true"
          className="ml-2 text-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          #
        </span>
      </a>
    </h3>
  )
}
