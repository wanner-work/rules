import { createFileRoute } from '@tanstack/react-router'
import ChangelogPage from '@/components/changelog/ChangelogPage'

export const Route = createFileRoute('/changelog')({
  validateSearch: (search): { package?: 'oxfmt-rules'; all?: boolean } => ({
    package: search.package === 'oxfmt-rules' ? 'oxfmt-rules' : undefined,
    all: search.all === true || undefined
  }),
  component: ChangelogPage
})
