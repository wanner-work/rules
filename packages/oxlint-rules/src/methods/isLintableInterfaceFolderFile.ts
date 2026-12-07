import type LintContext from '../types/LintContext'
import getFilePath from './getFilePath'
import isInterfaceFile from './isInterfaceFile'
import isTypeFile from './isTypeFile'

export default function isLintableInterfaceFolderFile(
  context: LintContext
): boolean {
  const filePath = getFilePath(context)

  return Boolean(
    filePath &&
    filePath !== '<input>' &&
    isInterfaceFile(filePath) &&
    !isTypeFile(filePath)
  )
}
