interface Props {
  text: string
}

export default function InlineText({ text }: Props) {
  return text.split('`').map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-code">
        {part}
      </code>
    ) : (
      part
    )
  )
}
