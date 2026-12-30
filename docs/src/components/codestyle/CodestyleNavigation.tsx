import CodestyleSectionMenu from '@/components/codestyle/CodestyleSectionMenu'
import type MarkdownHeading from '@/interfaces/markdown/MarkdownHeading'

interface Props {
  headings: MarkdownHeading[]
  activeId: string | null
}

export default function CodestyleNavigation({ headings, activeId }: Props) {
  return (
    <>
      <CodestyleSectionMenu headings={headings} activeId={activeId} />
      <nav aria-label="Contents" className="docs-navigation">
        <ul className="flex flex-col gap-1">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={heading.id === activeId ? 'location' : undefined}
                className={
                  heading.id === activeId
                    ? 'block rounded-md bg-surface px-3 py-2 text-sm text-foreground'
                    : 'block rounded-md px-3 py-2 text-sm text-muted hover:bg-surface hover:text-foreground'
                }
              >
                {heading.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
