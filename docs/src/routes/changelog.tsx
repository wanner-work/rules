import { createFileRoute } from '@tanstack/react-router'
import ChangelogPage from '@/components/changelog/ChangelogPage'

export const Route = createFileRoute('/changelog')({
  validateSearch: (search): { package?: 'oxfmt-rules' } =>
    search.package === 'oxfmt-rules' ? { package: 'oxfmt-rules' } : {},
  component: ChangelogPage
})
