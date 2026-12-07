import MESSAGE_IDS from '../constants/MESSAGE_IDS'
import getDefaultExportSpecifierNames from '../methods/getDefaultExportSpecifierNames'
import getFileNameWithoutExtension from '../methods/getFileNameWithoutExtension'
import getFilePath from '../methods/getFilePath'
import isLintableClassFile from '../methods/isLintableClassFile'
import isPascalCase from '../methods/isPascalCase'
import isTopLevelStatement from '../methods/isTopLevelStatement'
import type AstNode from '../types/AstNode'
import type LintContext from '../types/LintContext'
import type RuleListener from '../types/RuleListener'
import type RuleModule from '../types/RuleModule'

interface ClassCollection {
  classes: AstNode[]
  defaultExportedNames: Set<string>
  hasAnonymousDefaultExport: boolean
}

function collectClasses(
  context: LintContext,
  onExit: (collection: ClassCollection) => void
): RuleListener {
  const lintableClassFile = isLintableClassFile(context)
  const collection: ClassCollection = {
    classes: [],
    defaultExportedNames: new Set<string>(),
    hasAnonymousDefaultExport: false
  }

  if (!lintableClassFile) {
    return {}
  }

  return {
    ClassDeclaration(node) {
      if (!isTopLevelStatement(node)) {
        return
      }

      if (node.id?.type === 'Identifier') {
        collection.classes.push(node)
      }

      if (node.parent?.type === 'ExportDefaultDeclaration') {
        if (node.id?.type === 'Identifier') {
          collection.defaultExportedNames.add(node.id.name)
        } else {
          collection.hasAnonymousDefaultExport = true
        }
      }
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

const classNamePascalCaseRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require class names to use PascalCase.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.CLASS_NAME_PASCAL_CASE]:
        'Class name "{{name}}" must be PascalCase.'
    }
  },
  create(context) {
    return collectClasses(context, ({ classes }) => {
      classes.forEach((declaration) => {
        if (!isPascalCase(declaration.id.name)) {
          context.report({
            node: declaration.id,
            messageId: MESSAGE_IDS.CLASS_NAME_PASCAL_CASE,
            data: {
              name: declaration.id.name
            }
          })
        }
      })
    })
  }
}

const classFileNameMatchesNameRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require class file names to match class names.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.CLASS_FILENAME]:
        'Class file name "{{fileName}}" must match class name "{{name}}".'
    }
  },
  create(context) {
    return collectClasses(context, ({ classes }) => {
      if (classes.length !== 1) {
        return
      }

      const filePath = getFilePath(context)

      if (!filePath) {
        return
      }

      const declaration = classes[0]
      const fileName = getFileNameWithoutExtension(filePath)

      if (fileName !== declaration.id.name) {
        context.report({
          node: declaration.id,
          messageId: MESSAGE_IDS.CLASS_FILENAME,
          data: {
            fileName,
            name: declaration.id.name
          }
        })
      }
    })
  }
}

const classOnePerFileRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require exactly one top-level class per class file.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.CLASS_ONE_PER_FILE]:
        'Class files must contain only one top-level class.'
    }
  },
  create(context) {
    return collectClasses(context, ({ classes }) => {
      classes.slice(1).forEach((declaration) => {
        context.report({
          node: declaration.id,
          messageId: MESSAGE_IDS.CLASS_ONE_PER_FILE
        })
      })
    })
  }
}

const classRequireDefaultExportRule: RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require class files to default export their named class.'
    },
    schema: [],
    messages: {
      [MESSAGE_IDS.CLASS_DEFAULT_EXPORT]:
        'Class files must default export a named class declaration.'
    }
  },
  create(context) {
    return collectClasses(
      context,
      ({ classes, defaultExportedNames, hasAnonymousDefaultExport }) => {
        if (classes.length === 0 && !hasAnonymousDefaultExport) {
          return
        }

        const hasDefaultExportedClass = classes.some((declaration) =>
          defaultExportedNames.has(declaration.id.name)
        )

        if (hasDefaultExportedClass) {
          return
        }

        const firstClass = classes[0]

        if (firstClass) {
          context.report({
            node: firstClass.id,
            messageId: MESSAGE_IDS.CLASS_DEFAULT_EXPORT
          })
        }
      }
    )
  }
}

const CLASS_RULES = {
  classNamePascalCaseRule,
  classFileNameMatchesNameRule,
  classOnePerFileRule,
  classRequireDefaultExportRule
}

export default CLASS_RULES
