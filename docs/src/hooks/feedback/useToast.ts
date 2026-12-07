import { useEffect, useState } from 'react'
import TOAST from '@/constants/TOAST'
import type ToastMessage from '@/interfaces/feedback/ToastMessage'

export default function useToast() {
  const [message, setMessage] = useState<ToastMessage | null>(null)

  useEffect(() => {
    const handleToast = (event: Event) => {
      if (event instanceof CustomEvent) {
        setMessage({ ...(event.detail as ToastMessage) })
      }
    }

    window.addEventListener(TOAST.event, handleToast)

    return () => window.removeEventListener(TOAST.event, handleToast)
  }, [])

  useEffect(() => {
    if (!message) {
      return
    }

    const timeout = window.setTimeout(() => setMessage(null), TOAST.duration)

    return () => window.clearTimeout(timeout)
  }, [message])

  const dismiss = () => setMessage(null)

  return { message, dismiss }
}
