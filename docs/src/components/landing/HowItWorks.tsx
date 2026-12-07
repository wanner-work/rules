import CodeBlock from '@/components/code/CodeBlock'
import Section from '@/components/landing/Section'
import HOW_IT_WORKS from '@/constants/HOW_IT_WORKS'

export default function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      title="How it works"
      description="The linter enforces it, the formatter formats it, the file explains it."
    >
      <ol className="flex flex-col gap-12">
        {HOW_IT_WORKS.steps.map((step, index) => (
          <li key={step.name} className="flex gap-5 sm:gap-8">
            <span
              aria-hidden="true"
              className="pt-px font-mono text-sm text-muted tabular-nums"
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-mono text-sm font-medium">{step.name}</h3>
              <p className="mt-1.5 text-muted">{step.description}</p>
              <div className="mt-4">
                <CodeBlock code={step.code} language={step.language} copyable />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
