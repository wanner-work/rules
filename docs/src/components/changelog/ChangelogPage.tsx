import { getRouteApi, Link } from '@tanstack/react-router'
import MarkdownContent from '@/components/markdown/MarkdownContent'
import PageHeader from '@/components/rules/PageHeader'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'
import oxfmtChangelog from '../../../../packages/oxfmt-rules/CHANGELOG.md?raw'
import oxlintChangelog from '../../../../packages/oxlint-rules/CHANGELOG.md?raw'

export default function ChangelogPage() {
  const { package: selectedPackage } = getRouteApi('/changelog').useSearch()
  const showingFormatter = selectedPackage === 'oxfmt-rules'

  useDocumentTitle('Changelog')

  return (
    <div className="mx-auto w-full max-w-page px-6 pt-8 pb-24 lg:pt-16">
      <article className="w-full max-w-content min-w-0">
        <PageHeader
          title="Changelog"
          description="Release notes for oxlint-rules and oxfmt-rules."
        />
        <nav
          aria-label="Package changelogs"
          className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm"
        >
          <Link
            to="/changelog"
            search={{}}
            activeOptions={{ exact: true }}
            className="text-muted hover:text-accent aria-[current=page]:text-foreground aria-[current=page]:underline"
          >
            oxlint-rules
          </Link>
          <Link
            to="/changelog"
            search={{ package: 'oxfmt-rules' }}
            activeOptions={{ exact: true }}
            className="text-muted hover:text-accent aria-[current=page]:text-foreground aria-[current=page]:underline"
          >
            oxfmt-rules
          </Link>
        </nav>
        <MarkdownContent
          markdown={showingFormatter ? oxfmtChangelog : oxlintChangelog}
        />
      </article>
    </div>
  )
}
