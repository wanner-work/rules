import type LintContext from '../types/LintContext'
import getFilePath from './getFilePath'
import isTypeFile from './isTypeFile'

export default function isLintableTypeFile(context: LintContext): boolean {
  const filePath = getFilePath(context)

  return Boolean(filePath && filePath !== '<input>' && isTypeFile(filePath))
}
