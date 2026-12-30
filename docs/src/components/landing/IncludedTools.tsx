import { Link } from '@tanstack/react-router'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'

export default function IncludedTools() {
  return (
    <section className="landing-section">
      <h2>What’s included</h2>
      <div className="tool-links divide-y divide-border md:col-span-2">
        <Link to="/codestyle">
          <h3>CODESTYLE.md</h3>
          <p>Defines the style guide for agents.</p>
          <ArrowRightIcon />
        </Link>
        <Link to="/rules/{-$slug}" params={{ slug: undefined }}>
          <h3>Oxlint</h3>
          <p>Checks folders, names and exports.</p>
          <ArrowRightIcon />
        </Link>
        <Link to="/rules/{-$slug}" params={{ slug: 'setup' }} hash="configure">
          <h3>Oxfmt</h3>
          <p>Formats code and sorts imports.</p>
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
