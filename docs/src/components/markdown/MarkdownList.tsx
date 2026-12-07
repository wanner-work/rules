import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'
import getRuleId from '@/methods/markdown/getRuleId'

interface Props extends ComponentProps<'ul'>, ExtraProps {}

export default function MarkdownList({ node, className, children }: Props) {
  const isChecklist = className?.includes('contains-task-list') ?? false
  const isRuleList =
    node?.children.some(
      (child) => child.type === 'element' && getRuleId(child) !== null
    ) ?? false

  if (isChecklist) {
    return (
      <ul className="mt-6 divide-y divide-border border-y border-border *:py-3">
        {children}
      </ul>
    )
  }

  if (isRuleList) {
    return (
      <ul className="mt-6 divide-y divide-border border-y border-border text-muted *:py-4">
        {children}
      </ul>
    )
  }

  return (
    <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-muted *:pl-1">
      {children}
    </ul>
  )
}
