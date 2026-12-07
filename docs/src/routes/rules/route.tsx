import { createFileRoute } from '@tanstack/react-router'
import RulesLayout from '@/components/rules/RulesLayout'

export const Route = createFileRoute('/rules')({
  component: RulesLayout
})
