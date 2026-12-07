import { Link } from '@tanstack/react-router'
import LogoIcon from '@/components/icons/LogoIcon'

export default function HeaderLogo() {
  return (
    <Link
      to="/"
      aria-label="wanner.work/rules, home"
      className="-mx-1 flex shrink-0 items-center gap-2.5 rounded-md px-1 py-1 text-sm tracking-tight"
    >
      <LogoIcon />
      <span>
        <span className="text-muted">wanner.work/</span>
        <span className="font-medium text-foreground">rules</span>
      </span>
    </Link>
  )
}
