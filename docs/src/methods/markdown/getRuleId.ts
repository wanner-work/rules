import getNodeText from '@/methods/markdown/getNodeText'
import type MarkdownNode from '@/types/MarkdownNode'

export default function getRuleId(node: MarkdownNode | undefined) {
  const [first, second] = node?.children ?? []

  if (first?.type !== 'element' || first.tagName !== 'code') {
    return null
  }

  if (second?.type !== 'text' || !/^(:|\s\()/.test(second.value)) {
    return null
  }

  const id = getNodeText(first)

  return /^[a-z][a-z0-9]*(-[a-z0-9]+)+$|^[a-z]+\/[a-z-]+$/.test(id) ? id : null
}
