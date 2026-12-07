import type DiffType from '@/types/DiffType'

export default interface CodeLine {
  type: DiffType
  text: string
}
