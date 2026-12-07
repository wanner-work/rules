import type AstNode from '../types/AstNode'

export default function getDefaultExportSpecifierNames(
  node: AstNode
): string[] {
  return (node.specifiers ?? [])
    .filter(
      (specifier: AstNode) =>
        specifier.type === 'ExportSpecifier' &&
        specifier.exported?.type === 'Identifier' &&
        specifier.exported.name === 'default' &&
        specifier.local?.type === 'Identifier'
    )
    .map((specifier: AstNode) => specifier.local.name)
}
