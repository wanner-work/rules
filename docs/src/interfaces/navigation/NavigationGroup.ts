import type NavigationItem from '@/interfaces/navigation/NavigationItem'

export default interface NavigationGroup {
  title: string
  items: NavigationItem[]
}
