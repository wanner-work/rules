import { createFileRoute, notFound } from '@tanstack/react-router'
import RulesContent from '@/components/rules/RulesContent'
import NAVIGATION from '@/constants/NAVIGATION'

export const Route = createFileRoute('/rules/{-$slug}')({
  beforeLoad: ({ params }) => {
    const exists = NAVIGATION.groups
      .flatMap((group) => group.items)
      .some((item) => item.slug === params.slug)

    if (!exists) {
      throw notFound()
    }
  },
  component: RulesContent
})
