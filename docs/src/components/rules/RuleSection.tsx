import CodeBlock from '@/components/code/CodeBlock'
import InlineText from '@/components/text/InlineText'
import type Rule from '@/interfaces/rules/Rule'

interface Props {
  rule: Rule
}

export default function RuleSection({ rule }: Props) {
  return (
    <section
      id={rule.id}
      aria-labelledby={`${rule.id}-title`}
      className="mt-12"
    >
      <h2
        id={`${rule.id}-title`}
        className="font-mono text-base font-medium break-words"
      >
        <a
          href={`#${rule.id}`}
          title={rule.reason}
          aria-description={rule.reason}
          className="block transition-colors hover:text-accent"
        >
          {rule.id}
          <span aria-hidden="true" className="ml-2 text-muted">
            #
          </span>
        </a>
      </h2>
      <p className="mt-3 text-pretty">
        <InlineText text={rule.description} />
        {rule.severity === 'warn' && (
          <span className="text-muted"> Reported as a warning.</span>
        )}
      </p>
      <div className="mt-4">
        <CodeBlock
          code={rule.example.code}
          language={rule.example.language}
          filename={rule.example.filename}
          previousFilename={rule.example.previousFilename}
          diff
        />
      </div>
    </section>
  )
}
