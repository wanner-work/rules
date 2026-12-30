import { Link } from '@tanstack/react-router'
import ArrowLeftIcon from '@/components/icons/ArrowLeftIcon'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import type NavigationItem from '@/interfaces/navigation/NavigationItem'

interface Props {
  previous: NavigationItem | null
  next: NavigationItem | null
}

export default function Pager({ previous, next }: Props) {
  return (
    <nav aria-label="Pagination" className="mt-12 grid gap-3 sm:grid-cols-2">
      {previous ? (
        <Link
          to="/rules/{-$slug}"
          params={{ slug: previous.slug }}
          rel="prev"
          className="flex items-center gap-2 rounded-md p-3 text-sm font-medium hover:bg-surface"
        >
          <ArrowLeftIcon />
          {previous.title}
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      {next && (
        <Link
          to="/rules/{-$slug}"
          params={{ slug: next.slug }}
          rel="next"
          className="flex items-center justify-end gap-2 rounded-md p-3 text-sm font-medium hover:bg-surface"
        >
          {next.title}
          <ArrowRightIcon />
        </Link>
      )}
    </nav>
  )
}
