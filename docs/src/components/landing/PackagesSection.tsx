import { Link } from '@tanstack/react-router'
import PackageEntry from '@/components/landing/PackageEntry'
import Section from '@/components/landing/Section'
import PACKAGES from '@/constants/PACKAGES'

export default function PackagesSection() {
  return (
    <Section
      id="packages"
      title="Packages"
      description="Both wrap defineConfigWithRules around your existing config."
    >
      <div className="flex flex-col gap-20">
        {PACKAGES.list.map((packageInfo) => (
          <PackageEntry key={packageInfo.name} packageInfo={packageInfo} />
        ))}
      </div>
      <Link
        to="/changelog"
        className="mt-10 inline-block text-sm text-accent hover:underline"
      >
        Changelog
      </Link>
    </Section>
  )
}
