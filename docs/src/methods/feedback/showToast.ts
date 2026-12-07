import TOAST from '@/constants/TOAST'
import type ToastMessage from '@/interfaces/feedback/ToastMessage'

export default function showToast(message: ToastMessage) {
  window.dispatchEvent(new CustomEvent(TOAST.event, { detail: message }))
}
