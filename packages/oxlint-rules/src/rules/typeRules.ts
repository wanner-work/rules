import MESSAGE_IDS from '../constants/MESSAGE_IDS'
import getDefaultExportSpecifierNames from '../methods/getDefaultExportSpecifierNames'
import getFileNameWithoutExtension from '../methods/getFileNameWithoutExtension'
import getFilePath from '../methods/getFilePath'
import getTypeParameterNames from '../methods/getTypeParameterNames'
import isLintableTypeFile from '../methods/isLintableTypeFile'
import isPascalCase from '../methods/isPascalCase'
import isTopLevelStatement from '../methods/isTopLevelStatement'
import type AstNode from '../types/AstNode'
import type LintContext from '../types/LintContext'
import type RuleListener from '../types/RuleListener'
import type RuleModule from '../types/RuleModule'

interface TypeCollection {
  typeAliases: AstNode[]
  declarations: AstNode[]
  defaultExportedNames: Set<string>
}

const INTERFACE_COMPATIBLE_UTILITY_TYPES = new Set([
  'Pick',
  'Omit',
  'Partial',
  'Required',
  'Readonly'
])

function collectTypes(
  context: LintContext,
  onExit: (collection: TypeCollection) => void
): RuleListener {
  const collection: TypeCollection = {
    typeAliases: [],
    declarations: [],
    defaultExportedNames: new Set<string>()
  }

  if (!isLintableTypeFile(context)) {
    return {}
  }

  return {
    TSTypeAliasDeclaration(node) {
      if (!isTopLevelStatement(node) || node.id?.type !== 'Identifier') {
        return
      }

      collection.typeAliases.push(node)
      collection.declarations.push(node)
    },
    TSInterfaceDeclaration(node) {
      if (!isTopLevelStatement(node) || node.id?.type !== 'Identifier') {
        return
      }

      collection.declarations.push(node)
    },
    ExportDefaultDeclaration(node) {
      if (node.declaration?.type === 'Identifier') {
        collection.defaultExportedNames.add(node.declaration.name)
      }
    },
    ExportNamedDeclaration(node) {
      getDefaultExportSpecifierNames(node).forEach((name) => {
        collection.defaultExportedNames.add(name)
      })
    },
    'Program:exit'() {
      onExit(collection)
    }
  }
}

function getTypeReferenceName(node: AstNode): string | null {
  return node.typeName?.type === 'Identifier' ? node.typeName.name : null
}

function isStaticObjectType(
  node: AstNode | undefined,
  typeParameterNames: Set<string>
): boolean {
  if (node?.type === 'TSTypeLiteral') {
    return true
  }

  if (node?.type !== 'TSTypeReference') {
    return false
  }

  if (node.typeName?.type === 'TSQualifiedName') {
    return true
  }

  const name = getTypeReferenceName(node)

  return Boolean(name && !typeParameterNames.has(name))
}

function canBeInterface(node: AstNode): boolean {
  const typeParameterNames = getTypeParameterNames(node)
  const typeAnnotation = node.typeAnnotation

  if (typeAnnotation?.type === 'TSTypeReference') {
    const name = getTypeReferenceName(typeAnnotation)

    return Boolean(
      name &&
      INTERFACE_COMPATIBLE_UTILITY_TYPES.has(name) &&
      isStaticObjectType(
        typeAnnotation.typeArguments?.params?.[0],
        typeParameterNames
      )
    )
  }

  if (typeAnnotation?.type === 'TSIntersectionType') {
    const members = (typeAnnotation.types ?? []) as AstNode[]

    return members.every((member) =>
      isStaticObjectType(member, typeParameterNames)
    )
  }

  return false
}

const typeNamePascalCaseRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require type alias names in type files to use PascalCase.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.TYPE_NAME_PASCAL_CASE]:
        'Type name "{{name}}" must be PascalCase.'
    }
  },
  create(context) {
    return collectTypes(context, ({ typeAliases }) => {
      typeAliases.forEach((declaration) => {
        if (!isPascalCase(declaration.id.name)) {
          context.report({
            node: declaration.id,
            messageId: MESSAGE_IDS.TYPE_NAME_PASCAL_CASE,
            data: {
              name: declaration.id.name
            }
          })
        }
      })
    })
  }
}

const typeFileNameMatchesNameRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require type file names to match type alias names.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.TYPE_FILENAME]:
        'Type file name "{{fileName}}" must match type name "{{name}}".'
    }
  },
  create(context) {
    return collectTypes(context, ({ typeAliases, declarations }) => {
      if (typeAliases.length !== 1 || declarations.length !== 1) {
        return
      }

      const filePath = getFilePath(context)

      if (!filePath) {
        return
      }

      const declaration = typeAliases[0]
      const fileName = getFileNameWithoutExtension(filePath)

      if (fileName !== declaration.id.name) {
        context.report({
          node: declaration.id,
          messageId: MESSAGE_IDS.TYPE_FILENAME,
          data: {
            fileName,
            name: declaration.id.name
          }
        })
      }
    })
  }
}

const typeOnePerFileRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require exactly one type alias or interface per type file.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.TYPE_ONE_PER_FILE]:
        'Type files must contain only one type alias or interface.'
    }
  },
  create(context) {
    return collectTypes(context, ({ typeAliases, declarations }) => {
      if (typeAliases.length === 0) {
        return
      }

      declarations.slice(1).forEach((declaration) => {
        context.report({
          node: declaration.id,
          messageId: MESSAGE_IDS.TYPE_ONE_PER_FILE
        })
      })
    })
  }
}

const typeRequireDefaultExportRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require type aliases in type files to be default exported.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.TYPE_DEFAULT_EXPORT]:
        'Type files must default export their type alias (export type { {{name}} as default }).'
    }
  },
  create(context) {
    return collectTypes(
      context,
      ({ typeAliases, declarations, defaultExportedNames }) => {
        if (typeAliases.length === 0) {
          return
        }

        const hasDefaultExport = declarations.some((declaration) =>
          defaultExportedNames.has(declaration.id.name)
        )

        if (hasDefaultExport) {
          return
        }

        const firstTypeAlias = typeAliases[0]

        context.report({
          node: firstTypeAlias.id,
          messageId: MESSAGE_IDS.TYPE_DEFAULT_EXPORT,
          data: {
            name: firstTypeAlias.id.name
          }
        })
      }
    )
  }
}

const typePreferInterfaceRule: RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Prefer interfaces over type aliases that extend or reshape object types.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.TYPE_PREFER_INTERFACE]:
        'Type "{{name}}" describes an object shape. Use an interface that extends it instead.'
    }
  },
  create(context): RuleListener {
    const filePath = getFilePath(context)

    if (!filePath || filePath === '<input>') {
      return {}
    }

    return {
      TSTypeAliasDeclaration(node) {
        if (node.id?.type !== 'Identifier' || !canBeInterface(node)) {
          return
        }

        context.report({
          node: node.id,
          messageId: MESSAGE_IDS.TYPE_PREFER_INTERFACE,
          data: {
            name: node.id.name
          }
        })
      }
    }
  }
}

const TYPE_RULES = {
  typeNamePascalCaseRule,
  typeFileNameMatchesNameRule,
  typeOnePerFileRule,
  typeRequireDefaultExportRule,
  typePreferInterfaceRule
}

export default TYPE_RULES
