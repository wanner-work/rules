import CopyButton from '@/components/code/CopyButton'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRightIcon'
import DownloadIcon from '@/components/icons/DownloadIcon'
import CODESTYLE from '@/constants/CODESTYLE'
import SITE from '@/constants/SITE'
import TOAST from '@/constants/TOAST'

export default function CodestyleHeader() {
  return (
    <header className="border-b border-border pb-10">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        CODESTYLE.md
      </h1>
      <p className="mt-3 text-lg text-muted text-pretty">
        The one file your agent reads before it writes code.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CopyButton
          value={CODESTYLE.markdown}
          label="Copy"
          variant="primary"
          toast={TOAST.codestyleCopied}
        />
        <a
          href={SITE.codestyleRaw}
          download="CODESTYLE.md"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium transition hover:bg-surface active:scale-97"
        >
          <span className="flex text-muted">
            <DownloadIcon />
          </span>
          Download
        </a>
        <a
          href={SITE.codestyleRaw}
          className="inline-flex h-10 items-center gap-1.5 px-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          View raw
          <ArrowUpRightIcon />
        </a>
      </div>
    </header>
  )
}
