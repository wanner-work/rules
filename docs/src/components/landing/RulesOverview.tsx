import Section from '@/components/landing/Section'
import CategoryList from '@/components/rules/CategoryList'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'

export default function RulesOverview() {
  return (
    <Section
      id="rules"
      title="Rules"
      description={`${RULE_CATEGORIES.total} rules. Each one only fires inside its folder.`}
    >
      <CategoryList />
    </Section>
  )
}
