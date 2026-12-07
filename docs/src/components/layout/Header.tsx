import GitHubIcon from '@/components/icons/GitHubIcon'
import HeaderCopyButton from '@/components/layout/header/HeaderCopyButton'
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
  const isSetup = pathname === '/rules/setup'
  const isRules = pathname.startsWith('/rules') && !isSetup
  const isCodestyle = pathname === '/codestyle'
  const active = isSetup
    ? 'setup'
    : isRules
      ? 'rules'
      : isCodestyle
        ? 'codestyle'
        : null

  return (
    <header
      className={
        scrolled
          ? 'sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md transition-colors'
          : 'sticky top-0 z-30 border-b border-transparent bg-background transition-colors'
      }
    >
      <div className="relative mx-auto flex h-14 max-w-page items-center gap-10 px-6">
        <HeaderLogo />
        <HeaderNavigation active={active} />
        <div className="ml-auto flex items-center gap-3">
          <a
            href={SITE.github}
            aria-label="GitHub"
            className="flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:text-foreground"
          >
            <GitHubIcon />
          </a>
          <HeaderCopyButton />
          <HeaderMenu active={active} pathname={pathname} />
        </div>
      </div>
    </header>
  )
}
