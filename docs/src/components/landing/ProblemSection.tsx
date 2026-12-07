import CodeBlock from '@/components/code/CodeBlock'
import Section from '@/components/landing/Section'
import PROBLEM from '@/constants/PROBLEM'

export default function ProblemSection() {
  return (
    <Section
      id="problem"
      title={PROBLEM.title}
      description={PROBLEM.description}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {PROBLEM.trees.map((tree) => (
          <div key={tree.label} className="min-w-0">
            <p className="mb-3 text-sm text-muted">{tree.label}</p>
            <CodeBlock code={tree.code} language="text" />
          </div>
        ))}
      </div>
    </Section>
  )
}
