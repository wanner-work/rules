import { createFileRoute } from '@tanstack/react-router'
import LandingPage from '@/components/landing/LandingPage'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'

export const Route = createFileRoute('/')({
  validateSearch: (search): { category?: string } => {
    const category = RULE_CATEGORIES.list.find(
      (item) => item.slug === search.category
    )
    return category ? { category: category.slug } : {}
  },
  component: LandingPage
})
