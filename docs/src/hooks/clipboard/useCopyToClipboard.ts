import { useEffect, useState } from 'react'
import TOAST from '@/constants/TOAST'
import type ToastMessage from '@/interfaces/feedback/ToastMessage'
import copyText from '@/methods/clipboard/copyText'
import showToast from '@/methods/feedback/showToast'

export default function useCopyToClipboard() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) {
      return
    }

    const timeout = window.setTimeout(() => setCopied(false), 2000)

    return () => window.clearTimeout(timeout)
  }, [copied])

  const copy = async (value: string, toast?: ToastMessage) => {
    const success = await copyText(value)

    setCopied(success)

    if (!success) {
      showToast(TOAST.copyFailed)
    } else if (toast) {
      showToast(toast)
    }

    return success
  }

  return { copied, copy }
}
