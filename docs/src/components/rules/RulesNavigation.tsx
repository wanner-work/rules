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
      <nav
        aria-label="Rules"
        className="sticky top-28 hidden w-48 shrink-0 self-start lg:block"
      >
        <ul className="flex flex-col gap-8">
          {NAVIGATION.groups.map((group) => (
            <li key={group.title}>
              <p className="text-xs text-muted">{group.title}</p>
              <ul className="mt-3 flex flex-col gap-1 border-l border-border">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Link
                      to="/rules/{-$slug}"
                      params={{ slug: item.slug }}
                      activeOptions={{ exact: true }}
                      aria-current={item.slug === slug ? 'page' : undefined}
                      className={
                        item.slug === slug
                          ? '-ml-px block border-l border-accent py-1 pl-4 text-sm text-foreground'
                          : '-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition-colors hover:border-border hover:text-foreground'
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
