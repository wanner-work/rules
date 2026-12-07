import type MarkdownHeading from '@/interfaces/markdown/MarkdownHeading'
import slugify from '@/methods/markdown/slugify'

export default function getMarkdownHeadings(
  markdown: string
): MarkdownHeading[] {
  const headings: MarkdownHeading[] = []
  let fenced = false

  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) {
      fenced = !fenced
    } else if (!fenced && line.startsWith('## ')) {
      const title = line.slice(3).replaceAll('`', '').trim()

      headings.push({ id: slugify(title), title })
    }
  }

  return headings
}
