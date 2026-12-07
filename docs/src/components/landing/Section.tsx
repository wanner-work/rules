import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  description: string
  children: ReactNode
}

export default function Section({ id, title, description, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-14 border-t border-border"
    >
      <div className="mx-auto max-w-content px-6 py-20 sm:py-28">
        <h2
          id={`${id}-title`}
          className="text-2xl font-semibold tracking-tight text-balance"
        >
          {title}
        </h2>
        <p className="mt-3 text-muted text-pretty">{description}</p>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
