import type Rule from '@/interfaces/rules/Rule'

export default interface RuleCategory {
  slug: string
  title: string
  folder: string
  description: string
  rules: Rule[]
}
