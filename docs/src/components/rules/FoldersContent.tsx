import CodeBlock from '@/components/code/CodeBlock'
import ContentSection from '@/components/rules/ContentSection'
import PageHeader from '@/components/rules/PageHeader'
import FOLDERS from '@/constants/FOLDERS'

export default function FoldersContent() {
  return (
    <article>
      <PageHeader title="Folders" />
      <ContentSection id="tree" title="Single project">
        <CodeBlock code={FOLDERS.tree} language="text" />
      </ContentSection>
      <ContentSection
        id="split-layout"
        title="Client, server and shared"
        description="Oxlint applies the same rules in client/, server/ and shared/."
      >
        <CodeBlock code={FOLDERS.splitTree} language="text" />
      </ContentSection>
      <ContentSection
        id="lowercase"
        title="Folder names"
        description="Use lowercase letters, digits and hyphens."
      >
        <CodeBlock code={FOLDERS.naming} language="text" diff />
      </ContentSection>
      <ContentSection
        id="styles"
        title="Styles"
        description="Keep stylesheets in the frontend’s styles/ folder."
      >
        <CodeBlock code={FOLDERS.styles} language="text" diff />
      </ContentSection>
      <ContentSection
        id="subfolders"
        title="Subfolders"
        description="Group files by feature."
      >
        <CodeBlock code={FOLDERS.subfolders} language="text" />
      </ContentSection>
    </article>
  )
}
