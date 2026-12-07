import { Link } from '@tanstack/react-router'
import CodeBlock from '@/components/code/CodeBlock'
import Section from '@/components/landing/Section'
import SETUP from '@/constants/SETUP'
import SITE from '@/constants/SITE'

export default function CodestyleSection() {
  return (
    <Section
      id="codestyle"
      title="CODESTYLE.md"
      description="One file with every convention. Your agent reads it before it writes code, you read it in review."
    >
      <div className="flex flex-col gap-3">
        <CodeBlock code={SETUP.download} language="bash" copyable />
        <CodeBlock
          code={SETUP.agents}
          language="markdown"
          filename="AGENTS.md"
          copyable
        />
      </div>
      <p className="mt-4 text-sm text-muted">
        Link it from AGENTS.md, and from CLAUDE.md if you have one.
      </p>
      <ul className="mt-8 flex gap-5 text-sm">
        <li>
          <Link to="/codestyle" className="text-accent hover:underline">
            Open CODESTYLE.md
          </Link>
        </li>
        <li>
          <a
            href={SITE.codestyleRaw}
            download="CODESTYLE.md"
            className="text-accent hover:underline"
          >
            Download
          </a>
        </li>
        <li>
          <a href={SITE.codestyleRaw} className="text-accent hover:underline">
            View raw
          </a>
        </li>
      </ul>
    </Section>
  )
}
