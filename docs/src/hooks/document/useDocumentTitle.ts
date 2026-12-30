import { useEffect } from 'react'
import SITE from '@/constants/SITE'

export default function useDocumentTitle(title: string | null) {
  useEffect(() => {
    document.title = title ?? SITE.title
  }, [title])
}
