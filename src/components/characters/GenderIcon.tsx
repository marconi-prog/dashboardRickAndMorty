import { CircleHelp, CircleSlash, Mars, Venus } from 'lucide-react'
import type { CharacterGender } from '@/types/api'

const ICONS = {
  Female: Venus,
  Male: Mars,
  Genderless: CircleSlash,
  unknown: CircleHelp,
} satisfies Record<CharacterGender, unknown>

export function GenderIcon({ gender, className }: { gender: CharacterGender; className?: string }) {
  const Icon = ICONS[gender] ?? CircleHelp
  return <Icon className={className} aria-hidden="true" />
}
