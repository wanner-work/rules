import type LintContext from '../types/LintContext'
import getFilePath from './getFilePath'
import isClassFile from './isClassFile'

export default function isLintableClassFile(context: LintContext): boolean {
  const filePath = getFilePath(context)

  return Boolean(filePath && filePath !== '<input>' && isClassFile(filePath))
}
