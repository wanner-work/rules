import CodeBlock from '@/components/code/CodeBlock'
import ContentSection from '@/components/rules/ContentSection'
import PageHeader from '@/components/rules/PageHeader'
import FOLDERS from '@/constants/FOLDERS'

export default function FoldersContent() {
  return (
    <article>
      <PageHeader
        title="Folders"
        description="One lowercase folder per kind of file in each source tree."
        meta="convention"
      />
      <ContentSection
        id="tree"
        title="Tree"
        description="Use src/ for a single source tree. Add only the folders you need."
      >
        <CodeBlock code={FOLDERS.tree} language="text" />
      </ContentSection>
      <ContentSection
        id="split-layout"
        title="Client, server and shared"
        description="In a split project, use client/ for the frontend and server/ for the backend. Add shared/ for code used by both. Oxlint applies the same rules to each folder by name, with no extra configuration."
      >
        <CodeBlock code={FOLDERS.splitTree} language="text" />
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
        description="Keep stylesheets in the frontend's styles/ folder, for example src/styles/ or client/styles/. With Tailwind, use one global file for the theme."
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
