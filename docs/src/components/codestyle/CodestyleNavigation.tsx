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
      <nav
        aria-label="Contents"
        className="sticky top-28 hidden w-48 shrink-0 self-start lg:block"
      >
        <p className="text-xs text-muted">Contents</p>
        <ul className="mt-3 flex flex-col gap-1 border-l border-border">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={heading.id === activeId ? 'location' : undefined}
                className={
                  heading.id === activeId
                    ? '-ml-px block border-l border-accent py-1 pl-4 text-sm text-foreground'
                    : '-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition-colors hover:border-border hover:text-foreground'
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
