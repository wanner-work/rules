import { Link } from '@tanstack/react-router'
import RulesPageMenu from '@/components/rules/RulesPageMenu'
import NAVIGATION from '@/constants/NAVIGATION'

interface Props {
  slug: string | undefined
}

export default function RulesNavigation({ slug }: Props) {
  return (
    <>
      <RulesPageMenu slug={slug} />
      <nav aria-label="Rules" className="docs-navigation">
        <ul className="flex flex-col gap-8">
          {NAVIGATION.groups.map((group) => (
            <li key={group.title}>
              <ul aria-label={group.title} className="flex flex-col gap-1">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Link
                      to="/rules/{-$slug}"
                      params={{ slug: item.slug }}
                      activeOptions={{ exact: true }}
                      aria-current={item.slug === slug ? 'page' : undefined}
                      className={
                        item.slug === slug
                          ? 'block rounded-md bg-surface px-3 py-2 text-sm text-foreground'
                          : 'block rounded-md px-3 py-2 text-sm text-muted hover:bg-surface hover:text-foreground'
                      }
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
