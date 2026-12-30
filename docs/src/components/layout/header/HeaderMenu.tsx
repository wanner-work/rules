import { useEffect, useId, useRef, useState } from 'react'
import MenuIcon from '@/components/icons/MenuIcon'
import HeaderNavigation from '@/components/layout/header/HeaderNavigation'

interface Props {
  pathname: string
}

export default function HeaderMenu({ pathname }: Props) {
  const [openPathname, setOpenPathname] = useState<string | null>(null)
  const open = openPathname === pathname
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null)
        buttonRef.current?.focus()
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node

      if (
        !panelRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpenPathname(null)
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
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpenPathname(open ? null : pathname)}
        className="-mr-2 flex size-9 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:text-foreground"
      >
        <MenuIcon open={open} />
      </button>
      {open && (
        <div
          ref={panelRef}
          id={id}
          className="absolute inset-x-0 top-full border-b border-border bg-background px-3 pb-4"
        >
          <HeaderNavigation
            pathname={pathname}
            onSelect={() => setOpenPathname(null)}
          />
        </div>
      )}
    </div>
  )
}
