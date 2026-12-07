import type { ReactNode } from 'react'

interface Props {
  label: string
  activeLabel: string
  icon: ReactNode
  activeIcon: ReactNode
  active: boolean
}

export default function SwapLabel({
  label,
  activeLabel,
  icon,
  activeIcon,
  active
}: Props) {
  return (
    <span className="grid">
      <span
        className={
          active
            ? 'invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-2'
            : 'col-start-1 row-start-1 inline-flex items-center justify-center gap-2'
        }
      >
        {icon}
        {label}
      </span>
      <span
        className={
          active
            ? 'col-start-1 row-start-1 inline-flex items-center justify-center gap-2'
            : 'invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-2'
        }
      >
        <span
          key={active ? 'active' : 'idle'}
          className="flex motion-safe:animate-pop"
        >
          {activeIcon}
        </span>
        {activeLabel}
      </span>
    </span>
  )
}
