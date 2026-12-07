import { getRouteApi } from '@tanstack/react-router'
import CategoryContent from '@/components/rules/CategoryContent'
import FoldersContent from '@/components/rules/FoldersContent'
import IntroductionContent from '@/components/rules/IntroductionContent'
import SetupContent from '@/components/rules/SetupContent'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'

const routeApi = getRouteApi('/rules/{-$slug}')

export default function RulesContent() {
  const { slug } = routeApi.useParams()
  const category = RULE_CATEGORIES.list.find((entry) => entry.slug === slug)

  return (
    <>
      {category && <CategoryContent category={category} />}
      {slug === undefined && <IntroductionContent />}
      {slug === 'folders' && <FoldersContent />}
      {slug === 'setup' && <SetupContent />}
    </>
  )
}
