import { useEffect, useId, useRef, useState } from 'react'
import CheckIcon from '@/components/icons/CheckIcon'
import ChevronUpDownIcon from '@/components/icons/ChevronUpDownIcon'
import type MarkdownHeading from '@/interfaces/markdown/MarkdownHeading'

interface Props {
  headings: MarkdownHeading[]
  activeId: string | null
}

export default function CodestyleSectionMenu({ headings, activeId }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const currentTitle =
    headings.find((heading) => heading.id === activeId)?.title ?? 'Overview'

  useEffect(() => {
    if (!open) {
      return
    }

    panelRef.current
      ?.querySelector<HTMLElement>('[aria-current="location"], a')
      ?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node

      if (
        !panelRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <div className="relative lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={
          open
            ? 'flex h-11 w-full cursor-pointer items-center gap-3 rounded-md border border-muted bg-surface px-4 text-left text-sm'
            : 'flex h-11 w-full cursor-pointer items-center gap-3 rounded-md border border-border bg-surface px-4 text-left text-sm transition-colors hover:border-muted'
        }
      >
        <span className="text-muted">Section</span>
        <span className="truncate font-medium">{currentTitle}</span>
        <span className="ml-auto flex text-muted">
          <ChevronUpDownIcon />
        </span>
      </button>
      <div
        ref={panelRef}
        id={id}
        inert={!open}
        className={
          open
            ? 'visible absolute inset-x-0 top-full z-20 mt-1.5 origin-top translate-y-0 scale-100 rounded-md border border-border bg-background p-2 opacity-100 shadow-lg transition-all duration-150 ease-out motion-reduce:transition-none'
            : 'invisible absolute inset-x-0 top-full z-20 mt-1.5 origin-top -translate-y-1 scale-97 rounded-md border border-border bg-background p-2 opacity-0 shadow-lg transition-all duration-100 ease-in motion-reduce:transition-none'
        }
      >
        <nav aria-label="Contents">
          <ul>
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  aria-current={
                    heading.id === activeId ? 'location' : undefined
                  }
                  onClick={() => setOpen(false)}
                  className={
                    heading.id === activeId
                      ? 'flex h-9 items-center justify-between rounded-sm bg-surface px-3 text-sm font-medium'
                      : 'flex h-9 items-center justify-between rounded-sm px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground'
                  }
                >
                  {heading.title}
                  {heading.id === activeId && <CheckIcon />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
