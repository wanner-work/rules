import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'

export default function CategoryList() {
  const items = [
    ...RULE_CATEGORIES.list.map((category) => ({
      slug: category.slug,
      title: category.title,
      description: category.description,
      meta: `${category.rules.length} rules`
    })),
    {
      slug: 'folders',
      title: 'Folders',
      description: 'One src folder. One lowercase folder per kind of file.',
      meta: 'convention'
    }
  ]

  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            to="/rules/{-$slug}"
            params={{ slug: item.slug }}
            className="group flex items-center justify-between gap-6 py-5"
          >
            <span className="min-w-0">
              <span className="block font-medium transition-colors group-hover:text-accent">
                {item.title}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {item.description}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-muted">
              <span className="hidden sm:inline">{item.meta}</span>
              <span className="transition-transform group-hover:translate-x-0.5">
                <ArrowRightIcon />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
