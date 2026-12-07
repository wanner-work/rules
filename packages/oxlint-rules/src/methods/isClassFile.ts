import FILE_PATTERNS from '../constants/FILE_PATTERNS'
import isInFolder from './isInFolder'
import { ensureLeadingSlash } from './toPosixPath'
import toPosixPath from './toPosixPath'

export default function isClassFile(filePath: string): boolean {
  const normalizedPath = toPosixPath(filePath)
  const rootedPath = ensureLeadingSlash(normalizedPath)

  return FILE_PATTERNS.CLASS.test(rootedPath) && isInFolder(filePath, 'classes')
}
