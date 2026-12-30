import ArrowUpRightIcon from '@/components/icons/ArrowUpRightIcon'
import GitHubIcon from '@/components/icons/GitHubIcon'
import HeaderLogo from '@/components/layout/header/HeaderLogo'
import HeaderMenu from '@/components/layout/header/HeaderMenu'
import HeaderNavigation from '@/components/layout/header/HeaderNavigation'
import SITE from '@/constants/SITE'
import useScrolled from '@/hooks/scroll/useScrolled'

interface Props {
  pathname: string
}

export default function Header({ pathname }: Props) {
  const scrolled = useScrolled()

  return (
    <header
      className={
        scrolled
          ? 'sticky top-0 z-30 border-b border-border bg-background'
          : 'sticky top-0 z-30 border-b border-transparent bg-background'
      }
    >
      <div className="relative mx-auto grid h-16 max-w-page grid-cols-2 items-center px-6 md:h-20 md:grid-cols-6">
        <HeaderLogo />
        <div className="hidden md:col-span-4 md:flex md:justify-center">
          <HeaderNavigation pathname={pathname} />
        </div>
        <div className="flex items-center justify-end gap-3">
          <a
            href={SITE.github}
            aria-label="GitHub"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors hover:text-accent"
          >
            <GitHubIcon />
            <span className="hidden sm:inline">GitHub</span>
            <span className="hidden lg:inline">
              <ArrowUpRightIcon />
            </span>
          </a>
          <HeaderMenu pathname={pathname} />
        </div>
      </div>
    </header>
  )
}
