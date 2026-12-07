import { useEffect, useState } from 'react'
import type MarkdownHeading from '@/interfaces/markdown/MarkdownHeading'

export default function useActiveHeading(headings: MarkdownHeading[]) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      let current: string | null = null

      for (const heading of headings) {
        const element = document.getElementById(heading.id)

        if (element && element.getBoundingClientRect().top <= 200) {
          current = heading.id
        }
      }

      setActiveId(atBottom ? (headings.at(-1)?.id ?? current) : current)
    }

    const onScroll = () => {
      frame ||= window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [headings])

  return activeId
}
