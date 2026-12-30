import { Link } from '@tanstack/react-router'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Not found')

  return (
    <section className="mx-auto max-w-page px-6 py-32">
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        Page not found
      </h1>
      <Link
        to="/"
        className="mt-8 inline-flex text-sm text-accent hover:underline"
      >
        Go to homepage
      </Link>
    </section>
  )
}
