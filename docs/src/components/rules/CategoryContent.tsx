import PageHeader from '@/components/rules/PageHeader'
import RuleSection from '@/components/rules/RuleSection'
import type RuleCategory from '@/interfaces/rules/RuleCategory'

interface Props {
  category: RuleCategory
}

export default function CategoryContent({ category }: Props) {
  return (
    <article>
      <PageHeader
        title={category.title}
        description={category.description}
        meta={`${category.folder} · ${category.rules.length} rules`}
      />
      {category.rules.map((rule) => (
        <RuleSection key={rule.id} rule={rule} />
      ))}
    </article>
  )
}
