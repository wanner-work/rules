import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'
import getRuleDescription from '@/methods/markdown/getRuleDescription'
import getRuleId from '@/methods/markdown/getRuleId'

interface Props extends ComponentProps<'li'>, ExtraProps {}

export default function MarkdownListItem({ node, className, children }: Props) {
  const ruleId = getRuleId(node)

  if (className?.includes('task-list-item')) {
    return <li className="relative pl-8 leading-7 text-pretty">{children}</li>
  }

  if (ruleId) {
    return (
      <li id={ruleId} className="scroll-mt-20">
        <a
          href={`#${ruleId}`}
          className="group font-mono text-code font-medium break-words text-foreground transition-colors hover:text-accent"
        >
          {ruleId}
          <span
            aria-hidden="true"
            className="ml-2 text-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            #
          </span>
        </a>
        <p className="mt-1 leading-7 text-pretty">
          {getRuleDescription(children)}
        </p>
      </li>
    )
  }

  return <li className="leading-7 text-pretty">{children}</li>
}
