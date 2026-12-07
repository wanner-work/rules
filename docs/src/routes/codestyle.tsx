import { createFileRoute } from '@tanstack/react-router'
import CodestylePage from '@/components/codestyle/CodestylePage'

export const Route = createFileRoute('/codestyle')({
  component: CodestylePage
})
