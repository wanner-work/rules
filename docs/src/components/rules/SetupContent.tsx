import { Link } from '@tanstack/react-router'
import CodeBlock from '@/components/code/CodeBlock'
import PromptCard from '@/components/code/PromptCard'
import ContentSection from '@/components/rules/ContentSection'
import PageHeader from '@/components/rules/PageHeader'
import PACKAGES from '@/constants/PACKAGES'
import SETUP from '@/constants/SETUP'

export default function SetupContent() {
  return (
    <article>
      <PageHeader
        title="Setup"
        description="Paste the prompt into your agent or install the packages manually."
      />
      <PromptCard />
      <ContentSection id="install" title="Install the packages">
        <CodeBlock code={SETUP.install} language="bash" copyable />
      </ContentSection>
      <ContentSection id="configure" title="Configure Oxlint and Oxfmt">
        {PACKAGES.list.map((packageInfo) => (
          <CodeBlock
            key={packageInfo.name}
            code={packageInfo.config}
            language="ts"
            filename={packageInfo.configFilename}
            copyable
          />
        ))}
      </ContentSection>
      <ContentSection id="scripts" title="Add the scripts">
        <CodeBlock
          code={SETUP.scripts}
          language="json"
          filename="package.json"
          copyable
        />
      </ContentSection>
      <ContentSection
        id="codestyle"
        title="CODESTYLE.md"
        description="Download it to the project root and link it from AGENTS.md and CLAUDE.md."
      >
        <CodeBlock code={SETUP.download} language="bash" copyable />
        <CodeBlock
          code={SETUP.agents}
          language="markdown"
          filename="AGENTS.md"
          copyable
        />
        <p className="text-sm text-muted">
          <Link to="/codestyle" className="text-accent hover:underline">
            View CODESTYLE.md
          </Link>
        </p>
      </ContentSection>
    </article>
  )
}
