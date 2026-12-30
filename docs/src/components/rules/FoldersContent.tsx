import CodeBlock from '@/components/code/CodeBlock'
import ContentSection from '@/components/rules/ContentSection'
import PageHeader from '@/components/rules/PageHeader'
import FOLDERS from '@/constants/FOLDERS'

export default function FoldersContent() {
  return (
    <article>
      <PageHeader
        title="Folders"
        description="One src folder. One lowercase folder per kind of file."
        meta="convention"
      />
      <ContentSection
        id="tree"
        title="Tree"
        description="Add only the folders you need. The same rules apply under src/server/ or server/, for example in src/server/methods/auth/."
      >
        <CodeBlock code={FOLDERS.tree} language="text" />
      </ContentSection>
      <ContentSection
        id="lowercase"
        title="Lowercase"
        description="Folder names use lowercase letters, digits and hyphens. Nothing else."
      >
        <CodeBlock code={FOLDERS.naming} language="text" diff />
      </ContentSection>
      <ContentSection
        id="styles"
        title="Styles"
        description="Every stylesheet lives in src/styles. With Tailwind, one global file for the theme. No feature CSS."
      >
        <CodeBlock code={FOLDERS.styles} language="text" diff />
      </ContentSection>
      <ContentSection
        id="subfolders"
        title="Subfolders"
        description="Group by feature once a folder grows. Nest as deep as useful."
      >
        <CodeBlock code={FOLDERS.subfolders} language="text" />
      </ContentSection>
    </article>
  )
}
