import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  description: string
  children: ReactNode
}

export default function ContentSection({
  id,
  title,
  description,
  children
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 border-b border-border py-12"
    >
      <h2 id={`${id}-title`} className="text-lg font-semibold tracking-tight">
        <a href={`#${id}`} className="transition-colors hover:text-accent">
          {title}
        </a>
      </h2>
      <p className="mt-2 text-muted text-pretty">{description}</p>
      <div className="mt-6 flex flex-col gap-3">{children}</div>
    </section>
  )
}
