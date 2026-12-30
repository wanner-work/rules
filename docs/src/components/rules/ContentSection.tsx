import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  description?: string
  children: ReactNode
}

export default function ContentSection({
  id,
  title,
  description,
  children
}: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-12">
      <h2 id={`${id}-title`} className="text-lg font-semibold tracking-tight">
        <a href={`#${id}`} className="transition-colors hover:text-accent">
          {title}
        </a>
      </h2>
      {description && <p className="mt-2 text-muted">{description}</p>}
      <div className="mt-4 flex flex-col gap-3">{children}</div>
    </section>
  )
}
