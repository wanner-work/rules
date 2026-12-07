import { Link } from '@tanstack/react-router'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Not found')

  return (
    <section className="mx-auto max-w-content px-6 py-32">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        This page does not exist.
      </h1>
      <Link
        to="/"
        className="mt-8 inline-flex text-sm text-accent hover:underline"
      >
        Back to the start
      </Link>
    </section>
  )
}
