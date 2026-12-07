import CodestyleSection from '@/components/landing/CodestyleSection'
import Hero from '@/components/landing/Hero'
import HowItWorks from '@/components/landing/HowItWorks'
import PackagesSection from '@/components/landing/PackagesSection'
import ProblemSection from '@/components/landing/ProblemSection'
import RulesOverview from '@/components/landing/RulesOverview'
import SetupPromptSection from '@/components/landing/SetupPromptSection'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'

export default function LandingPage() {
  useDocumentTitle(null)

  return (
    <>
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <PackagesSection />
      <CodestyleSection />
      <SetupPromptSection />
      <RulesOverview />
    </>
  )
}
