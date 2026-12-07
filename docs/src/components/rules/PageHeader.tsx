interface Props {
  title: string
  description: string
  meta?: string
}

export default function PageHeader({ title, description, meta }: Props) {
  return (
    <header className="border-b border-border pb-10">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-lg text-muted text-pretty">{description}</p>
      {meta && <p className="mt-5 font-mono text-xs text-muted">{meta}</p>}
    </header>
  )
}
