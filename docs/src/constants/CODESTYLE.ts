import SETUP from '@/constants/SETUP'
import type Step from '@/interfaces/landing/Step'
import type MarkdownHeading from '@/interfaces/markdown/MarkdownHeading'
import getMarkdownHeadings from '@/methods/markdown/getMarkdownHeadings'
import markdown from '../../../CODESTYLE.md?raw'

const CODESTYLE: {
  markdown: string
  headings: MarkdownHeading[]
  steps: Step[]
} = {
  markdown,
  headings: getMarkdownHeadings(markdown),
  steps: [
    {
      name: 'Download it',
      description: 'Save it to the root of your project.',
      code: SETUP.download,
      language: 'bash'
    },
    {
      name: 'Link it',
      description: 'Add this to AGENTS.md, and to CLAUDE.md if you have one.',
      code: SETUP.agents,
      language: 'markdown',
      filename: 'AGENTS.md'
    }
  ]
}

export default CODESTYLE
