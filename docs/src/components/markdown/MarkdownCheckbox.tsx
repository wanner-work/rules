import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'
import CheckIcon from '@/components/icons/CheckIcon'

interface Props extends ComponentProps<'input'>, ExtraProps {}

export default function MarkdownCheckbox({ checked }: Props) {
  return (
    <span
      aria-hidden="true"
      className={
        checked
          ? 'absolute top-4.5 left-0 flex size-4 items-center justify-center rounded-sm bg-foreground text-background'
          : 'absolute top-4.5 left-0 flex size-4 items-center justify-center rounded-sm border border-muted/50'
      }
    >
      {checked && <CheckIcon />}
    </span>
  )
}
