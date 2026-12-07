import CodestyleHeader from '@/components/codestyle/CodestyleHeader'
import CodestyleNavigation from '@/components/codestyle/CodestyleNavigation'
import CodestyleUsage from '@/components/codestyle/CodestyleUsage'
import MarkdownContent from '@/components/markdown/MarkdownContent'
import CODESTYLE from '@/constants/CODESTYLE'
import useDocumentTitle from '@/hooks/document/useDocumentTitle'
import useActiveHeading from '@/hooks/scroll/useActiveHeading'

export default function CodestylePage() {
  const activeId = useActiveHeading(CODESTYLE.headings)

  useDocumentTitle('CODESTYLE.md')

  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-6 pt-8 pb-24 lg:flex-row lg:gap-16 lg:pt-16">
      <CodestyleNavigation headings={CODESTYLE.headings} activeId={activeId} />
      <article className="w-full max-w-content min-w-0">
        <CodestyleHeader />
        <CodestyleUsage />
        <MarkdownContent markdown={CODESTYLE.markdown} />
      </article>
    </div>
  )
}
