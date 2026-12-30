import type AstNode from '../types/AstNode'
import isTopLevelStatement from './isTopLevelStatement'

export default function isTopLevelFunctionVariable(node: AstNode): boolean {
  return (
    node.parent?.type === 'VariableDeclaration' &&
    isTopLevelStatement(node.parent)
  )
}
