import type AstNode from '../types/AstNode'

export default function isTopLevelStatement(node: AstNode): boolean {
  const parent = node.parent

  if (parent?.type === 'Program') {
    return true
  }

  return (
    (parent?.type === 'ExportNamedDeclaration' ||
      parent?.type === 'ExportDefaultDeclaration') &&
    parent.parent?.type === 'Program'
  )
}
