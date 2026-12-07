import type AstNode from '../types/AstNode'

export default function getTypeParameterNames(node: AstNode): Set<string> {
  const params = node.typeParameters?.params ?? []

  const names = params.map((param: AstNode) =>
    typeof param.name === 'string'
      ? param.name
      : (param.name as AstNode | undefined)?.name
  )

  return new Set(
    names.filter((name): name is string => typeof name === 'string')
  )
}
