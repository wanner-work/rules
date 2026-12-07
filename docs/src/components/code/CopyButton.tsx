import SwapLabel from '@/components/code/SwapLabel'
import CheckIcon from '@/components/icons/CheckIcon'
import CopyIcon from '@/components/icons/CopyIcon'
import useCopyToClipboard from '@/hooks/clipboard/useCopyToClipboard'
import type ToastMessage from '@/interfaces/feedback/ToastMessage'

interface Props {
  value: string
  label: string
  variant: 'primary' | 'quiet'
  toast?: ToastMessage
  copiedLabel?: string
}

export default function CopyButton({
  value,
  label,
  variant,
  toast,
  copiedLabel = 'Copied'
}: Props) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <button
      type="button"
      onClick={() => void copy(value, toast)}
      aria-label={variant === 'quiet' ? label : undefined}
      className={
        variant === 'primary'
          ? 'inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition hover:opacity-85 active:scale-97'
          : 'inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-border hover:text-foreground'
      }
    >
      {variant === 'primary' ? (
        <SwapLabel
          label={label}
          activeLabel={copiedLabel}
          icon={<CopyIcon />}
          activeIcon={<CheckIcon />}
          active={copied}
        />
      ) : (
        <span
          key={copied ? 'copied' : 'idle'}
          className={copied ? 'flex motion-safe:animate-pop' : 'flex'}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </span>
      )}
      {!toast && (
        <span className="sr-only" aria-live="polite">
          {copied ? 'Copied to clipboard' : ''}
        </span>
      )}
    </button>
  )
}
