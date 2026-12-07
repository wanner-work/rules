import type MarkdownNode from '@/types/MarkdownNode'

export default function getNodeText(
  node: MarkdownNode | MarkdownNode['children'][number]
): string {
  if (node.type === 'text') {
    return node.value
  }

  if (node.type === 'element') {
    return node.children.map((child) => getNodeText(child)).join('')
  }

  return ''
}
