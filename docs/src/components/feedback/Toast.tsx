import CheckIcon from '@/components/icons/CheckIcon'
import CloseIcon from '@/components/icons/CloseIcon'
import useToast from '@/hooks/feedback/useToast'

export default function Toast() {
  const { message, dismiss } = useToast()

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-6"
    >
      {message && (
        <button
          type="button"
          key={message.title + message.description}
          onClick={dismiss}
          className="pointer-events-auto flex w-full max-w-sm cursor-pointer items-start gap-3 rounded-lg border border-border bg-background p-4 text-left shadow-lg motion-safe:animate-toast-in"
        >
          <span
            className={
              message.tone === 'success'
                ? 'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-added-surface text-added'
                : 'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-removed-surface text-removed'
            }
          >
            {message.tone === 'success' ? <CheckIcon /> : <CloseIcon />}
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">{message.title}</span>
            <span className="text-sm text-muted">{message.description}</span>
          </span>
        </button>
      )}
    </div>
  )
}
