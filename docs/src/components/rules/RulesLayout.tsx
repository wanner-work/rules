import { Outlet, useParams } from '@tanstack/react-router'
import Pager from '@/components/rules/Pager'
import RulesNavigation from '@/components/rules/RulesNavigation'
import NAVIGATION from '@/constants/NAVIGATION'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'

export default function RulesLayout() {
  const slug = useParams({
    strict: false,
    select: (params) => params.slug
  })
  const items = NAVIGATION.groups.flatMap((group) => group.items)
  const index = items.findIndex((item) => item.slug === slug)

  useDocumentTitle(slug === undefined ? 'Rules' : (items[index]?.title ?? null))

  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-6 pt-8 pb-24 lg:flex-row lg:gap-16 lg:pt-16">
      <RulesNavigation slug={slug} />
      <div className="w-full max-w-content min-w-0">
        <Outlet />
        {index !== -1 && (
          <Pager
            previous={items[index - 1] ?? null}
            next={items[index + 1] ?? null}
          />
        )}
      </div>
    </div>
  )
}
