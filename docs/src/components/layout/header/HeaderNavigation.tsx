import { Link } from '@tanstack/react-router'

interface Props {
  active: 'rules' | 'setup' | 'codestyle' | null
}

export default function HeaderNavigation({ active }: Props) {
  const getClassName = (isActive: boolean) =>
    isActive
      ? 'relative flex h-14 items-center text-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-foreground'
      : 'relative flex h-14 items-center text-muted transition-colors hover:text-foreground'

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-6 text-sm">
        <li>
          <Link
            to="/rules/{-$slug}"
            params={{ slug: undefined }}
            activeOptions={{ exact: true }}
            aria-current={active === 'rules' ? 'page' : undefined}
            className={getClassName(active === 'rules')}
          >
            Rules
          </Link>
        </li>
        <li>
          <Link
            to="/rules/{-$slug}"
            params={{ slug: 'setup' }}
            activeOptions={{ exact: true }}
            aria-current={active === 'setup' ? 'page' : undefined}
            className={getClassName(active === 'setup')}
          >
            Setup
          </Link>
        </li>
        <li>
          <Link
            to="/codestyle"
            aria-current={active === 'codestyle' ? 'page' : undefined}
            className={getClassName(active === 'codestyle')}
          >
            CODESTYLE.md
          </Link>
        </li>
      </ul>
    </nav>
  )
}
