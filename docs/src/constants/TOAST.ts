import type ToastMessage from '@/interfaces/feedback/ToastMessage'

const TOAST: {
  event: string
  duration: number
  promptCopied: ToastMessage
  codestyleCopied: ToastMessage
  copyFailed: ToastMessage
} = {
  event: 'rules:toast',
  duration: 3200,
  promptCopied: {
    title: 'Setup prompt copied',
    description: 'Paste it into OpenCode, Claude Code, Codex or any agent.',
    tone: 'success'
  },
  codestyleCopied: {
    title: 'CODESTYLE.md copied',
    description: 'Paste it into your project root.',
    tone: 'success'
  },
  copyFailed: {
    title: 'Could not copy',
    description:
      'Your browser blocked the clipboard. Select the text and copy it manually.',
    tone: 'error'
  }
}

export default TOAST
