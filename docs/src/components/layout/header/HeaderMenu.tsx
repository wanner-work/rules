import { Link } from '@tanstack/react-router'
import { useEffect, useId, useRef, useState } from 'react'
import CheckIcon from '@/components/icons/CheckIcon'
import CopyIcon from '@/components/icons/CopyIcon'
import MenuIcon from '@/components/icons/MenuIcon'
import SETUP from '@/constants/SETUP'
import TOAST from '@/constants/TOAST'
import useCopyToClipboard from '@/hooks/clipboard/useCopyToClipboard'

interface Props {
  active: 'rules' | 'setup' | 'codestyle' | null
  pathname: string
}

export default function HeaderMenu({ active, pathname }: Props) {
  const [openPathname, setOpenPathname] = useState<string | null>(null)
  const open = openPathname === pathname
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const { copied, copy } = useCopyToClipboard()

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

  const getClassName = (isActive: boolean) =>
    isActive
      ? 'flex h-11 w-full items-center justify-between text-foreground'
      : 'flex h-11 w-full cursor-pointer items-center justify-between text-muted transition-colors hover:text-foreground'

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
          className="absolute inset-x-0 top-full border-b border-border bg-background"
        >
          <nav aria-label="Main" className="px-6 py-2">
            <ul className="flex flex-col divide-y divide-border text-sm">
              <li>
                <Link
                  to="/rules/{-$slug}"
                  params={{ slug: undefined }}
                  activeOptions={{ exact: true }}
                  aria-current={active === 'rules' ? 'page' : undefined}
                  className={getClassName(active === 'rules')}
                >
                  Rules
                </Link>
              </li>
              <li>
                <Link
                  to="/rules/{-$slug}"
                  params={{ slug: 'setup' }}
                  activeOptions={{ exact: true }}
                  aria-current={active === 'setup' ? 'page' : undefined}
                  className={getClassName(active === 'setup')}
                >
                  Setup
                </Link>
              </li>
              <li>
                <Link
                  to="/codestyle"
                  aria-current={active === 'codestyle' ? 'page' : undefined}
                  className={getClassName(active === 'codestyle')}
                >
                  CODESTYLE.md
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => void copy(SETUP.prompt, TOAST.promptCopied)}
                  className={getClassName(false)}
                >
                  {copied ? 'Prompt copied' : 'Copy setup prompt'}
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  )
}
