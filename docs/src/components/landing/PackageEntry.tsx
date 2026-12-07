import CodeBlock from '@/components/code/CodeBlock'
import InlineText from '@/components/text/InlineText'
import type PackageInfo from '@/interfaces/packages/PackageInfo'

interface Props {
  packageInfo: PackageInfo
}

export default function PackageEntry({ packageInfo }: Props) {
  return (
    <article aria-labelledby={packageInfo.name}>
      <h3 id={packageInfo.name} className="font-mono text-base font-medium">
        {packageInfo.name}
      </h3>
      <p className="mt-2 text-muted">{packageInfo.description}</p>
      <div className="mt-6 flex flex-col gap-3">
        <CodeBlock code={packageInfo.install} language="bash" copyable />
        <CodeBlock
          code={packageInfo.config}
          language="ts"
          filename={packageInfo.configFilename}
          copyable
        />
      </div>
      <ul className="mt-6 flex flex-col gap-2 text-sm">
        {packageInfo.enforces.map((line) => (
          <li key={line} className="flex gap-3">
            <span aria-hidden="true" className="text-muted">
              –
            </span>
            <span>
              <InlineText text={line} />
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-6 flex gap-5 text-sm">
        <li>
          <a href={packageInfo.npmUrl} className="text-accent hover:underline">
            npm
          </a>
        </li>
        <li>
          <a
            href={packageInfo.sourceUrl}
            className="text-accent hover:underline"
          >
            Source
          </a>
        </li>
      </ul>
    </article>
  )
}
