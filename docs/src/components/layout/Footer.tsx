import { Link } from '@tanstack/react-router'
import GitHubIcon from '@/components/icons/GitHubIcon'
import LogoIcon from '@/components/icons/LogoIcon'
import FooterNavColumn from '@/components/layout/footer/FooterNavColumn'
import FOOTER from '@/constants/FOOTER'
import SITE from '@/constants/SITE'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-page px-6">
        <div className="flex flex-col gap-12 py-14 sm:py-16 lg:flex-row lg:justify-between">
          <div>
            <Link
              to="/"
              aria-label="wanner.work/rules, home"
              className="-mx-1 inline-flex items-center gap-2.5 rounded-md px-1 py-1 text-sm tracking-tight"
            >
              <LogoIcon />
              <span>
                <span className="text-muted">wanner.work/</span>
                <span className="font-medium text-foreground">rules</span>
              </span>
            </Link>
            <p className="mt-2 text-sm text-muted">{FOOTER.tagline}</p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 sm:gap-x-16 lg:gap-x-20"
          >
            {FOOTER.columns.map((column) => (
              <FooterNavColumn key={column.title} column={column} />
            ))}
          </nav>
        </div>
        <div className="flex items-center justify-between gap-6 border-t border-border py-6 text-sm text-muted">
          <p>
            © {FOOTER.year}{' '}
            <a
              href={SITE.author}
              className="transition-colors hover:text-foreground"
            >
              wanner.work
            </a>{' '}
            · MIT
          </p>
          <a
            href={SITE.github}
            aria-label="GitHub repository"
            className="flex text-muted transition-colors hover:text-foreground"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
