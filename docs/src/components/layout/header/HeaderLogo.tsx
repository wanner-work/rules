import { Link } from '@tanstack/react-router'
import LogoIcon from '@/components/icons/LogoIcon'

export default function HeaderLogo() {
  return (
    <Link
      to="/"
      aria-label="wanner.work/rules, home"
      className="inline-flex items-center gap-2 rounded-md py-1 justify-self-start"
    >
      <LogoIcon />
      <span className="text-3xl font-bold tracking-tighter">Rules</span>
    </Link>
  )
}
