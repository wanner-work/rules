import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import MarkdownBlockquote from '@/components/markdown/MarkdownBlockquote'
import MarkdownCheckbox from '@/components/markdown/MarkdownCheckbox'
import MarkdownCode from '@/components/markdown/MarkdownCode'
import MarkdownHeading from '@/components/markdown/MarkdownHeading'
import MarkdownLink from '@/components/markdown/MarkdownLink'
import MarkdownList from '@/components/markdown/MarkdownList'
import MarkdownListItem from '@/components/markdown/MarkdownListItem'
import MarkdownOrderedList from '@/components/markdown/MarkdownOrderedList'
import MarkdownParagraph from '@/components/markdown/MarkdownParagraph'
import MarkdownPre from '@/components/markdown/MarkdownPre'
import MarkdownSubheading from '@/components/markdown/MarkdownSubheading'
import MarkdownTable from '@/components/markdown/MarkdownTable'
import MarkdownTableCell from '@/components/markdown/MarkdownTableCell'
import MarkdownTableHeaderCell from '@/components/markdown/MarkdownTableHeaderCell'

interface Props {
  markdown: string
}

export default function MarkdownContent({ markdown }: Props) {
  return (
    <div className="pt-12">
      <Markdown
        remarkPlugins={[remarkGfm]}
        disallowedElements={['h1']}
        components={{
          h2: MarkdownHeading,
          h3: MarkdownSubheading,
          p: MarkdownParagraph,
          ul: MarkdownList,
          ol: MarkdownOrderedList,
          li: MarkdownListItem,
          input: MarkdownCheckbox,
          code: MarkdownCode,
          pre: MarkdownPre,
          a: MarkdownLink,
          blockquote: MarkdownBlockquote,
          table: MarkdownTable,
          th: MarkdownTableHeaderCell,
          td: MarkdownTableCell
        }}
      >
        {markdown}
      </Markdown>
    </div>
  )
}
