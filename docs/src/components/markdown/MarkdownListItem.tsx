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
          className="block font-mono text-code font-medium break-words text-foreground hover:text-accent"
        >
          {ruleId}
          <span aria-hidden="true" className="ml-2 text-muted">
            #
          </span>
          <span className="mt-1 block font-sans text-base leading-7 font-normal">
            {getRuleDescription(children)}
          </span>
        </a>
      </li>
    )
  }

  return <li className="leading-7 text-pretty">{children}</li>
}
