import type AstNode from '../types/AstNode'
import isTopLevelStatement from './isTopLevelStatement'

export default function isTopLevelFunctionDeclaration(node: AstNode): boolean {
  return isTopLevelStatement(node)
}
