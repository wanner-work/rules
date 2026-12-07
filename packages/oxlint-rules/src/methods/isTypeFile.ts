import FILE_PATTERNS from '../constants/FILE_PATTERNS'
import isInFolder from './isInFolder'
import { ensureLeadingSlash } from './toPosixPath'
import toPosixPath from './toPosixPath'

export default function isTypeFile(filePath: string): boolean {
  const normalizedPath = toPosixPath(filePath)
  const rootedPath = ensureLeadingSlash(normalizedPath)

  return FILE_PATTERNS.TYPE.test(rootedPath) && isInFolder(filePath, 'types')
}
