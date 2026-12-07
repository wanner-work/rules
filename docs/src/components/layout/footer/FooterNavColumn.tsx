import { Link } from '@tanstack/react-router'
import type FooterColumn from '@/interfaces/footer/FooterColumn'

interface Props {
  column: FooterColumn
}

export default function FooterNavColumn({ column }: Props) {
  return (
    <div>
      <h2 className="text-sm text-muted">{column.title}</h2>
      <ul className="mt-4 flex flex-col gap-2.5 text-sm">
        {column.links.map((link) => (
          <li key={link.title}>
            {link.href ? (
              <a
                href={link.href}
                className="transition-colors hover:text-accent"
              >
                {link.title}
              </a>
            ) : link.to ? (
              <Link
                to={link.to}
                className="transition-colors hover:text-accent"
              >
                {link.title}
              </Link>
            ) : (
              <Link
                to="/rules/{-$slug}"
                params={{ slug: link.slug }}
                className="transition-colors hover:text-accent"
              >
                {link.title}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
