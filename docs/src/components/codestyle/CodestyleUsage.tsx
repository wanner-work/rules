import CodeBlock from '@/components/code/CodeBlock'
import CODESTYLE from '@/constants/CODESTYLE'

export default function CodestyleUsage() {
  return (
    <section id="use-it" aria-labelledby="use-it-title" className="mt-12">
      <h2 id="use-it-title" className="text-lg font-semibold tracking-tight">
        <a href="#use-it" className="transition-colors hover:text-accent">
          Agent setup
        </a>
      </h2>
      <ol className="mt-6 flex flex-col gap-8">
        {CODESTYLE.steps.map((step, index) => (
          <li key={step.name} className="flex gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="pt-px text-sm text-muted tabular-nums"
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-medium">{step.description}</h3>
              <div className="mt-4">
                <CodeBlock
                  code={step.code}
                  language={step.language}
                  filename={step.filename}
                  copyable
                />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
