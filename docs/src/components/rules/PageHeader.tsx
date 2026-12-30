interface Props {
  title: string
  description?: string
  meta?: string
}

export default function PageHeader({ title, description, meta }: Props) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      {description && <p className="mt-3 text-lg text-muted">{description}</p>}
      {meta && <p className="mt-2 font-mono text-sm text-muted">{meta}</p>}
    </header>
  )
}
