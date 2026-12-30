import CodeBlock from '@/components/code/CodeBlock'
import CategoryList from '@/components/rules/CategoryList'
import ContentSection from '@/components/rules/ContentSection'
import PageHeader from '@/components/rules/PageHeader'
import InlineText from '@/components/text/InlineText'
import BUILTIN_RULES from '@/constants/BUILTIN_RULES'
import PACKAGES from '@/constants/PACKAGES'

export default function IntroductionContent() {
  const [oxlintPackage] = PACKAGES.list

  return (
    <article>
      <PageHeader title="Rules" />
      <CategoryList />
      <ContentSection id="enable" title="Enable the rules">
        {oxlintPackage && (
          <CodeBlock
            code={oxlintPackage.config}
            language="ts"
            filename={oxlintPackage.configFilename}
            copyable
          />
        )}
      </ContentSection>
      <ContentSection id="also-enabled" title="Built-in Oxlint rules">
        <ul>
          {BUILTIN_RULES.list.map((rule) => (
            <li
              key={rule.id}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <code className="shrink-0 font-mono text-code sm:w-72">
                {rule.id}
              </code>
              <span className="text-sm text-muted">
                <InlineText text={rule.description} />
              </span>
            </li>
          ))}
        </ul>
      </ContentSection>
    </article>
  )
}
