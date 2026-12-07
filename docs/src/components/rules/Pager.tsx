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
          className="group flex flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-surface"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <ArrowLeftIcon />
            Previous
          </span>
          <span className="text-sm font-medium transition-colors group-hover:text-accent">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      {next && (
        <Link
          to="/rules/{-$slug}"
          params={{ slug: next.slug }}
          className="group flex flex-col items-end gap-1 rounded-lg border border-border p-4 text-right transition-colors hover:bg-surface"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted">
            Next
            <ArrowRightIcon />
          </span>
          <span className="text-sm font-medium transition-colors group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
