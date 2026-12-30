import { getRouteApi, Link } from '@tanstack/react-router'
import CodeBlock from '@/components/code/CodeBlock'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import RULE_CATEGORIES from '@/constants/rules/RULE_CATEGORIES'

export default function RulesOverview() {
  const route = getRouteApi('/')
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const category =
    RULE_CATEGORIES.list.find((item) => item.slug === search.category) ??
    RULE_CATEGORIES.list[0]
  const examples: Record<string, string> = {
    'component-default-export-function-declaration':
      'Declare components as functions',
    'method-options-interface': 'Keep the options interface local',
    'hook-naming-convention': 'Start hook names with use',
    'interface-no-i-prefix': 'Remove the I prefix from interface names',
    'type-prefer-interface': 'Use interfaces for object shapes',
    'constant-no-mutable-state': 'Keep mutable state out of constants',
    'class-filename-matches-name': 'Match the class name to the file name'
  }
  const rule =
    category.rules.find((item) => examples[item.id]) ?? category.rules[0]
  return (
    <section
      id="rules"
      aria-label="Rule examples"
      className="rule-demo flex min-w-0 flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-3">
        <code className="text-code text-muted">
          {rule.example.filename.split('/').pop()}
        </code>
        <select
          aria-label="Rule category"
          value={category.slug}
          onChange={(event) =>
            void navigate({
              search: { category: event.target.value },
              resetScroll: false
            })
          }
          className="h-9 cursor-pointer rounded-md bg-transparent px-1 text-sm font-medium hover:bg-surface"
        >
          {RULE_CATEGORIES.list.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>
      </div>
      <div aria-live="polite" className="flex-1">
        <CodeBlock
          {...rule.example}
          filename={
            rule.example.previousFilename ? rule.example.filename : undefined
          }
          bare
          diff
          wrap
        />
      </div>
      <Link
        className="flex min-h-14 items-center justify-between gap-4 bg-surface px-5 py-3 text-sm hover:underline"
        to="/rules/{-$slug}"
        params={{ slug: category.slug }}
        hash={rule.id}
      >
        {examples[rule.id] ?? 'View rule'} <ArrowRightIcon />
      </Link>
    </section>
  )
}
