import CopyButton from '@/components/code/CopyButton'
import GitHubIcon from '@/components/icons/GitHubIcon'
import SETUP from '@/constants/SETUP'
import SITE from '@/constants/SITE'
import TOAST from '@/constants/TOAST'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto max-w-page px-6 pt-24 pb-20 sm:pt-36 sm:pb-28"
    >
      <h1
        id="hero-title"
        className="text-4xl font-semibold tracking-tighter text-balance sm:text-5xl lg:text-7xl"
      >
        <span className="sm:whitespace-nowrap">
          Agents write a lot of code.
        </span>
        <br />
        <span className="text-muted sm:whitespace-nowrap">
          Keep it in shape.
        </span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted text-pretty">
        Without rules, every prompt puts code somewhere new and you lose track.
        Two packages and one file draw the lines.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <CopyButton
          value={SETUP.prompt}
          label="Copy setup prompt"
          variant="primary"
          toast={TOAST.promptCopied}
          copiedLabel="Prompt copied"
        />
        <a
          href={SITE.github}
          className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-surface"
        >
          <GitHubIcon />
          GitHub
        </a>
      </div>
    </section>
  )
}
