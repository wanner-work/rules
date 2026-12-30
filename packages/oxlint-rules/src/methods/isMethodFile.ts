import FILE_PATTERNS from '../constants/FILE_PATTERNS'
import ensureLeadingSlash from './ensureLeadingSlash'
import isInFolder from './isInFolder'
import toPosixPath from './toPosixPath'

export default function isMethodFile(filePath: string): boolean {
  const normalizedPath = toPosixPath(filePath)
  const rootedPath = ensureLeadingSlash(normalizedPath)

  return (
    FILE_PATTERNS.METHOD.test(rootedPath) && isInFolder(filePath, 'methods')
  )
}
