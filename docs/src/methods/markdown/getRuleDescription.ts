import { Children, type ReactNode } from 'react'

export default function getRuleDescription(children: ReactNode): ReactNode[] {
  const [, ...rest] = Children.toArray(children)
  const [first, ...others] = rest

  if (typeof first === 'string') {
    const text = first.replace(/^:\s*|^\s+/, '')

    return [text.charAt(0).toUpperCase() + text.slice(1), ...others]
  }

  return rest
}
