import ArrowUpRightIcon from '@/components/icons/ArrowUpRightIcon'
import PACKAGES from '@/constants/PACKAGES'
import SITE from '@/constants/SITE'

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
      <a className="hover:text-foreground" href={SITE.author}>
        wanner.work
      </a>
      <nav
        aria-label="Project"
        className="flex flex-wrap items-center gap-x-6 gap-y-2"
      >
        {PACKAGES.list.map((pkg) => (
          <a
            key={pkg.name}
            href={pkg.npmUrl}
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            {pkg.name.replace('@wanner.work/', '')}
            <ArrowUpRightIcon />
          </a>
        ))}
      </nav>
    </footer>
  )
}
