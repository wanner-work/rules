import { Link } from '@tanstack/react-router'
import { useEffect, useId, useRef, useState } from 'react'
import CheckIcon from '@/components/icons/CheckIcon'
import ChevronUpDownIcon from '@/components/icons/ChevronUpDownIcon'
import NAVIGATION from '@/constants/NAVIGATION'

interface Props {
  slug: string | undefined
}

export default function RulesPageMenu({ slug }: Props) {
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const open = openSlug === (slug ?? '')
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const currentTitle =
    NAVIGATION.groups
      .flatMap((group) => group.items)
      .find((item) => item.slug === slug)?.title ?? 'Introduction'

  useEffect(() => {
    if (!open) {
      return
    }

    panelRef.current
      ?.querySelector<HTMLElement>('[aria-current="page"], a')
      ?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenSlug(null)
        buttonRef.current?.focus()
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node

      if (
        !panelRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpenSlug(null)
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
        onClick={() => setOpenSlug(open ? null : (slug ?? ''))}
        className={
          open
            ? 'flex h-11 w-full cursor-pointer items-center gap-3 rounded-md border border-muted bg-surface px-4 text-left text-sm'
            : 'flex h-11 w-full cursor-pointer items-center gap-3 rounded-md border border-border bg-surface px-4 text-left text-sm transition-colors hover:border-muted'
        }
      >
        <span className="text-muted">Page</span>
        <span className="font-medium">{currentTitle}</span>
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
        <nav aria-label="Rules pages">
          <ul className="flex flex-col gap-2">
            {NAVIGATION.groups.map((group) => (
              <li key={group.title}>
                <p className="px-3 pt-2 pb-1 text-xs text-muted">
                  {group.title}
                </p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <Link
                        to="/rules/{-$slug}"
                        params={{ slug: item.slug }}
                        activeOptions={{ exact: true }}
                        aria-current={item.slug === slug ? 'page' : undefined}
                        onClick={() => setOpenSlug(null)}
                        className={
                          item.slug === slug
                            ? 'flex h-9 items-center justify-between rounded-sm bg-surface px-3 text-sm font-medium'
                            : 'flex h-9 items-center justify-between rounded-sm px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground'
                        }
                      >
                        {item.title}
                        {item.slug === slug && <CheckIcon />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
