export default function ensureLeadingSlash(filePath: string): string {
  return filePath.startsWith('/') ? filePath : `/${filePath}`
}
