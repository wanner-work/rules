import { getRouteApi, Link, useLocation } from '@tanstack/react-router'
import MarkdownContent from '@/components/markdown/MarkdownContent'
import PageHeader from '@/components/rules/PageHeader'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'
import oxfmtChangelog from '../../../../packages/oxfmt-rules/CHANGELOG.md?raw'
import oxlintChangelog from '../../../../packages/oxlint-rules/CHANGELOG.md?raw'

export default function ChangelogPage() {
  const { package: selectedPackage, all } =
    getRouteApi('/changelog').useSearch()
  const hash = useLocation({ select: (location) => location.hash })
  const showingFormatter = selectedPackage === 'oxfmt-rules'
  const releases = (showingFormatter ? oxfmtChangelog : oxlintChangelog)
    .split(/(?=^## )/m)
    .slice(1)
  const expanded = all || Boolean(hash)

  useDocumentTitle('Changelog')

  return (
    <div className="mx-auto w-full max-w-page px-6 pt-8 pb-24 lg:pt-16">
      <article className="w-full min-w-0">
        <PageHeader title="Changelog" />
        <nav
          aria-label="Package changelogs"
          className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          <Link
            to="/changelog"
            search={{}}
            activeOptions={{ exact: true }}
            aria-current={!showingFormatter ? 'page' : undefined}
            className={
              showingFormatter
                ? 'text-muted hover:text-accent'
                : 'underline underline-offset-4'
            }
          >
            oxlint-rules
          </Link>
          <Link
            to="/changelog"
            search={{ package: 'oxfmt-rules' }}
            activeOptions={{ exact: true }}
            aria-current={showingFormatter ? 'page' : undefined}
            className={
              showingFormatter
                ? 'underline underline-offset-4'
                : 'text-muted hover:text-accent'
            }
          >
            oxfmt-rules
          </Link>
        </nav>
        <MarkdownContent
          markdown={(expanded ? releases : releases.slice(0, 3)).join('')}
        />
        {!expanded && releases.length > 3 && (
          <Link
            to="/changelog"
            search={{ package: selectedPackage, all: true }}
            resetScroll={false}
            className="mt-8 inline-flex h-10 items-center text-sm font-medium underline underline-offset-4"
          >
            Show more
          </Link>
        )}
      </article>
    </div>
  )
}
