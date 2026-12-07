import CopyButton from '@/components/code/CopyButton'
import useHighlightedCode from '@/hooks/code/useHighlightedCode'
import parseCode from '@/methods/code/parseCode'
import type CodeLanguage from '@/types/CodeLanguage'

interface Props {
  code: string
  language: CodeLanguage
  filename?: string
  previousFilename?: string
  diff?: boolean
  copyable?: boolean
  wrap?: boolean
  bare?: boolean
}

export default function CodeBlock({
  code,
  language,
  filename,
  previousFilename,
  diff = false,
  copyable = false,
  wrap = false,
  bare = false
}: Props) {
  const html = useHighlightedCode(code, language, diff)
  const lines = parseCode(code, diff)
  const copyValue = lines
    .filter((line) => line.type !== 'removed')
    .map((line) => line.text)
    .join('\n')

  return (
    <figure
      className={
        bare
          ? 'relative'
          : 'relative overflow-hidden rounded-lg border border-border bg-surface'
      }
    >
      {filename && (
        <figcaption className="flex h-10 items-center gap-2 border-b border-border pr-2 pl-4 font-mono text-xs text-muted">
          {previousFilename && (
            <>
              <del className="truncate text-removed">{previousFilename}</del>
              <span aria-hidden="true">→</span>
            </>
          )}
          <span className="truncate text-foreground">
            {previousFilename && <span className="sr-only">renamed to </span>}
            {filename}
          </span>
          {copyable && (
            <span className="ml-auto">
              <CopyButton value={copyValue} label="Copy code" variant="quiet" />
            </span>
          )}
        </figcaption>
      )}
      {!filename && copyable && (
        <span className="absolute top-2 right-2 z-10 rounded-md bg-surface">
          <CopyButton value={copyValue} label="Copy code" variant="quiet" />
        </span>
      )}
      <div
        data-code=""
        data-diff-view={diff ? '' : undefined}
        data-wrap={wrap ? '' : undefined}
        className={
          !filename && copyable
            ? 'overflow-x-auto py-3.5 pr-10 font-mono text-code'
            : 'overflow-x-auto py-3.5 font-mono text-code'
        }
      >
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre>
            <code>
              {lines.map((line, index) => (
                <span
                  key={index}
                  data-line=""
                  data-diff={line.type === 'context' ? undefined : line.type}
                >
                  {line.text}
                </span>
              ))}
            </code>
          </pre>
        )}
      </div>
    </figure>
  )
}
