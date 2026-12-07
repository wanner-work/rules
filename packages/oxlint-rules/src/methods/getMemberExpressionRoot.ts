import type AstNode from '../types/AstNode'

export default function getMemberExpressionRoot(
  node: AstNode | undefined
): AstNode | null {
  let current = node

  while (
    current?.type === 'MemberExpression' ||
    current?.type === 'TSNonNullExpression' ||
    current?.type === 'ChainExpression'
  ) {
    current =
      current.type === 'MemberExpression'
        ? (current.object as AstNode)
        : (current.expression as AstNode)
  }

  return current?.type === 'Identifier' ? current : null
}
