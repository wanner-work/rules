import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'

export default function CategoryList() {
  const items = [
    ...RULE_CATEGORIES.list.map((category) => ({
      slug: category.slug,
      title: category.title
    })),
    {
      slug: 'folders',
      title: 'Folders'
    }
  ]

  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            to="/rules/{-$slug}"
            params={{ slug: item.slug }}
            className="flex items-center justify-between gap-6 rounded-md px-3 py-3 hover:bg-surface hover:text-accent"
          >
            {item.title}
            <ArrowRightIcon />
          </Link>
        </li>
      ))}
    </ul>
  )
}
