import { Clapperboard, UsersRound, type LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  countKey: 'characters' | 'episodes'
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/personagens', label: 'Personagens', icon: UsersRound, countKey: 'characters' },
  { to: '/episodios', label: 'Episódios', icon: Clapperboard, countKey: 'episodes' },
]
