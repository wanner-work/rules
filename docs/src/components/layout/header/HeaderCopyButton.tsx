import SwapLabel from '@/components/code/SwapLabel'
import CheckIcon from '@/components/icons/CheckIcon'
import CopyIcon from '@/components/icons/CopyIcon'
import SETUP from '@/constants/SETUP'
import TOAST from '@/constants/TOAST'
import useCopyToClipboard from '@/hooks/clipboard/useCopyToClipboard'

export default function HeaderCopyButton() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <button
      type="button"
      onClick={() => void copy(SETUP.prompt, TOAST.promptCopied)}
      className="hidden h-8 cursor-pointer items-center gap-2 rounded-md border border-border px-3 text-sm text-foreground transition-colors hover:bg-surface md:inline-flex"
    >
      <SwapLabel
        label="Copy prompt"
        activeLabel="Prompt copied"
        icon={
          <span className="flex text-muted">
            <CopyIcon />
          </span>
        }
        activeIcon={
          <span className="flex text-added">
            <CheckIcon />
          </span>
        }
        active={copied}
      />
    </button>
  )
}
