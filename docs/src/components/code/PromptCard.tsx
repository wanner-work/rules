import { useState } from 'react'
import CodeBlock from '@/components/code/CodeBlock'
import SwapLabel from '@/components/code/SwapLabel'
import CheckIcon from '@/components/icons/CheckIcon'
import CopyIcon from '@/components/icons/CopyIcon'
import SETUP from '@/constants/SETUP'
import TOAST from '@/constants/TOAST'
import useCopyToClipboard from '@/hooks/clipboard/useCopyToClipboard'

export default function PromptCard() {
  const { copied, copy } = useCopyToClipboard()
  const [expanded, setExpanded] = useState(false)
  const handleCopy = async () => {
    if (!(await copy(SETUP.prompt, TOAST.promptCopied))) {
      setExpanded(true)
    }
  }

  return (
    <div id="prompt">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-foreground px-3 text-sm font-medium text-background hover:opacity-85"
        >
          <SwapLabel
            label="Copy setup prompt"
            activeLabel="Prompt copied"
            icon={<CopyIcon />}
            activeIcon={<CheckIcon />}
            active={copied}
          />
        </button>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="prompt-text"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex h-10 w-28 cursor-pointer items-center justify-center rounded-md px-3 text-sm font-medium hover:bg-surface"
        >
          {expanded ? 'Hide prompt' : 'View prompt'}
        </button>
      </div>
      <div
        id="prompt-text"
        hidden={!expanded}
        className="mt-4 max-h-96 overflow-auto rounded-lg bg-surface"
      >
        {expanded && (
          <CodeBlock code={SETUP.prompt} language="markdown" wrap bare />
        )}
      </div>
    </div>
  )
}
