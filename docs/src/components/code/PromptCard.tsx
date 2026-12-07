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
    const success = await copy(SETUP.prompt, TOAST.promptCopied)

    if (!success) {
      setExpanded(true)
    }
  }

  return (
    <figure
      className={
        copied
          ? 'overflow-hidden rounded-lg border border-added bg-surface transition-colors duration-300'
          : 'overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-300'
      }
    >
      <figcaption className="flex h-12 items-center justify-between gap-3 border-b border-border pr-2 pl-4">
        <span className="font-mono text-xs text-muted">prompt.md</span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-md bg-foreground px-3 text-sm font-medium text-background transition hover:opacity-85 active:scale-97"
        >
          <SwapLabel
            label="Copy prompt"
            activeLabel="Prompt copied"
            icon={<CopyIcon />}
            activeIcon={<CheckIcon />}
            active={copied}
          />
        </button>
      </figcaption>
      <div className="relative">
        <div className={expanded ? '' : 'max-h-72 overflow-hidden'}>
          <CodeBlock code={SETUP.prompt} language="markdown" wrap bare />
        </div>
        {!expanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-surface to-transparent" />
        )}
        <div
          className={
            expanded
              ? 'flex justify-center border-t border-border py-2'
              : 'absolute inset-x-0 bottom-0 flex justify-center py-3'
          }
        >
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="cursor-pointer rounded-md border border-border bg-background px-3 py-1.5 text-sm text-muted shadow-xs transition-colors hover:text-foreground"
          >
            {expanded ? 'Show less' : 'Show full prompt'}
          </button>
        </div>
      </div>
    </figure>
  )
}
