import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'
import type NavigationGroup from '@/interfaces/navigation/NavigationGroup'

const NAVIGATION: { groups: NavigationGroup[] } = {
  groups: [
    {
      title: 'Overview',
      items: [{ slug: undefined, title: 'Introduction' }]
    },
    {
      title: 'Rules',
      items: RULE_CATEGORIES.list.map((category) => ({
        slug: category.slug,
        title: category.title
      }))
    },
    {
      title: 'Project',
      items: [
        { slug: 'folders', title: 'Folders' },
        { slug: 'setup', title: 'Setup' }
      ]
    }
  ]
}

export default NAVIGATION
