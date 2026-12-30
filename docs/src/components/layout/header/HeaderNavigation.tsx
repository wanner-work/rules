import { Link } from '@tanstack/react-router'

interface Props {
  pathname: string
  onSelect?: () => void
}

export default function HeaderNavigation({ pathname, onSelect }: Props) {
  const current =
    pathname.startsWith('/rules/') && pathname !== '/rules/setup'
      ? '/rules'
      : pathname
  return (
    <nav aria-label="Main" className="main-navigation">
      <Link
        to="/"
        onClick={onSelect}
        activeOptions={{ exact: true, includeSearch: false }}
      >
        Overview
      </Link>
      <Link
        to="/rules/{-$slug}"
        params={{ slug: 'setup' }}
        onClick={onSelect}
        activeOptions={{ exact: true }}
      >
        Setup
      </Link>
      <Link
        to="/rules/{-$slug}"
        params={{ slug: undefined }}
        onClick={onSelect}
        activeOptions={{ exact: true }}
        aria-current={current === '/rules' ? 'page' : undefined}
      >
        Rule reference
      </Link>
      <Link to="/codestyle" onClick={onSelect}>
        Style guide
      </Link>
      <Link
        to="/changelog"
        onClick={onSelect}
        activeOptions={{ includeSearch: false }}
      >
        Changelog
      </Link>
    </nav>
  )
}
