import type { CharacterGender, CharacterStatus } from '@/types/api'

export interface Option<T extends string = string> {
  value: T
  label: string
}

/*
 * Opções dos filtros. Os valores enviados são exatamente os aceitos pelos
 * parâmetros da API (status, gender e species); os rótulos são a tradução
 * exibida na interface. Nenhum dado de personagem é definido aqui.
 */

export const STATUS_OPTIONS: Option<CharacterStatus>[] = [
  { value: 'Alive', label: 'Vivo' },
  { value: 'Dead', label: 'Morto' },
  { value: 'unknown', label: 'Desconhecido' },
]

export const GENDER_OPTIONS: Option<CharacterGender>[] = [
  { value: 'Female', label: 'Feminino' },
  { value: 'Male', label: 'Masculino' },
  { value: 'Genderless', label: 'Sem gênero' },
  { value: 'unknown', label: 'Desconhecido' },
]

export const SPECIES_OPTIONS: Option[] = [
  { value: 'Human', label: 'Humano' },
  { value: 'Alien', label: 'Alienígena' },
  { value: 'Humanoid', label: 'Humanoide' },
  { value: 'Animal', label: 'Animal' },
  { value: 'Robot', label: 'Robô' },
  { value: 'Mythological Creature', label: 'Criatura mitológica' },
  { value: 'Cronenberg', label: 'Cronenberg' },
  { value: 'Poopybutthole', label: 'Poopybutthole' },
  { value: 'Disease', label: 'Doença' },
  { value: 'unknown', label: 'Desconhecida' },
]

function findLabel(options: Option[], value: string): string | undefined {
  return options.find((option) => option.value.toLowerCase() === value.toLowerCase())?.label
}

export function statusLabel(status: CharacterStatus): string {
  return findLabel(STATUS_OPTIONS, status) ?? status
}

export function genderLabel(gender: CharacterGender): string {
  return findLabel(GENDER_OPTIONS, gender) ?? gender
}

export function speciesLabel(species: string): string {
  return findLabel(SPECIES_OPTIONS, species) ?? species
}

/** Nomes de origem e localização vêm em inglês; só "unknown" é traduzido. */
export function placeLabel(name: string): string {
  return name.toLowerCase() === 'unknown' ? 'Desconhecida' : name
}

export function isCharacterStatus(value: string): value is CharacterStatus {
  return STATUS_OPTIONS.some((option) => option.value === value)
}

export function isCharacterGender(value: string): value is CharacterGender {
  return GENDER_OPTIONS.some((option) => option.value === value)
}

export function isSpeciesOption(value: string): boolean {
  return SPECIES_OPTIONS.some((option) => option.value === value)
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count.toLocaleString('pt-BR')} ${count === 1 ? singular : plural}`
}
