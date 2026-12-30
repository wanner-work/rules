import PACKAGES from '@/constants/PACKAGES'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'
import SITE from '@/constants/SITE'
import type FooterColumn from '@/interfaces/footer/FooterColumn'

const FOOTER: {
  tagline: string
  year: number
  columns: FooterColumn[]
} = {
  tagline: 'Consistent code for humans and agents.',
  year: 2026,
  columns: [
    {
      title: 'Rules',
      links: [
        ...RULE_CATEGORIES.list.map((category) => ({
          title: category.title,
          slug: category.slug
        })),
        { title: 'Folders', slug: 'folders' }
      ]
    },
    {
      title: 'Project',
      links: [
        { title: 'Setup', slug: 'setup' },
        { title: 'CODESTYLE.md', to: '/codestyle' },
        { title: 'Changelog', to: '/changelog' },
        { title: 'GitHub', href: SITE.github }
      ]
    },
    {
      title: 'Packages',
      links: [
        ...PACKAGES.list.map((entry) => ({
          title: entry.name.replace('@wanner.work/', ''),
          href: entry.npmUrl
        })),
        { title: 'All on npm', href: SITE.npm }
      ]
    }
  ]
}

export default FOOTER
