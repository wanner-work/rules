import { useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import PageHeader from '@/components/rules/PageHeader'
import RuleSection from '@/components/rules/RuleSection'
import type RuleCategory from '@/interfaces/rules/RuleCategory'

interface Props {
  category: RuleCategory
}

export default function CategoryContent({ category }: Props) {
  const [expandedSlug, setExpandedSlug] = useState<string>()
  const hash = useLocation({ select: (location) => location.hash })
  const expanded =
    expandedSlug === category.slug ||
    category.rules.some((rule) => rule.id === hash)
  const visible = expanded ? category.rules : category.rules.slice(0, 3)
  return (
    <article>
      <PageHeader title={category.title} meta={category.folder} />
      {visible.map((rule) => (
        <RuleSection key={rule.id} rule={rule} />
      ))}
      {visible.length < category.rules.length && (
        <button
          type="button"
          className="mt-8 h-10 cursor-pointer text-sm font-medium underline underline-offset-4"
          onClick={() => setExpandedSlug(category.slug)}
        >
          Show more
        </button>
      )}
    </article>
  )
}
