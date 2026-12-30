import PromptCard from '@/components/code/PromptCard'
import IncludedTools from '@/components/landing/IncludedTools'
import RulesOverview from '@/components/landing/RulesOverview'
import CategoryList from '@/components/rules/CategoryList'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'

export default function LandingPage() {
  useDocumentTitle(null)

  return (
    <>
      <div className="mx-auto grid w-full max-w-page items-start gap-10 px-6 py-10 md:grid-cols-2 md:py-16 lg:gap-16 lg:py-20">
        <section>
          <h1 className="hero-title font-semibold tracking-tighter text-balance">
            Coding rules for AI agents
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Keep React and TypeScript code consistent across agents. Set your
            project conventions once instead of repeating them in every prompt.
          </p>
          <div className="mt-8">
            <PromptCard />
          </div>
        </section>
        <RulesOverview />
      </div>
      <div className="mx-auto grid max-w-page gap-12 px-6 pt-6 pb-14 md:gap-16">
        <IncludedTools />
        <section className="landing-section">
          <h2>Rules by folder</h2>
          <div className="-mx-3 md:col-span-2">
            <CategoryList />
          </div>
        </section>
      </div>
    </>
  )
}
