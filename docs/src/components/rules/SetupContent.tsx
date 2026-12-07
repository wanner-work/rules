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
        description="Install two packages, add one file. Or let your agent do it."
      />
      <ContentSection
        id="install"
        title="Install"
        description="Both packages and their peers as dev dependencies."
      >
        <CodeBlock code={SETUP.install} language="bash" copyable />
      </ContentSection>
      <ContentSection
        id="configure"
        title="Configure"
        description="Your own config is merged on top of the defaults."
      >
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
      <ContentSection
        id="scripts"
        title="Scripts"
        description="Lint and format from the command line and in CI."
      >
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
          Read it first:{' '}
          <Link to="/codestyle" className="text-accent hover:underline">
            CODESTYLE.md
          </Link>
        </p>
      </ContentSection>
      <ContentSection
        id="prompt"
        title="Setup prompt"
        description="Or paste this into your coding agent and let it do all of the above."
      >
        <PromptCard />
      </ContentSection>
    </article>
  )
}
