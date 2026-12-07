import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

interface Props extends ComponentProps<'table'>, ExtraProps {}

export default function MarkdownTable({ children }: Props) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  )
}
