/**
 * Tipos que espelham as respostas da Rick and Morty API.
 * Referência: https://rickandmortyapi.com/documentation
 */

/** Metadados de paginação devolvidos em todo endpoint de listagem. */
export interface PageInfo {
  count: number
  pages: number
  next: string | null
  prev: string | null
}

export interface Paginated<T> {
  info: PageInfo
  results: T[]
}

/** Referência a outro recurso (nome + URL na API). */
export interface ResourceRef {
  name: string
  url: string
}

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown'
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown'

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  type: string
  gender: CharacterGender
  origin: ResourceRef
  location: ResourceRef
  image: string
  episode: string[]
  url: string
  created: string
}

export interface Episode {
  id: number
  name: string
  /** Data de exibição em inglês, por exemplo "December 2, 2013". */
  air_date: string
  /** Código do episódio, por exemplo "S01E01". */
  episode: string
  characters: string[]
  url: string
  created: string
}

/** Filtros aceitos por GET /character. */
export interface CharacterFilters {
  name: string
  status: CharacterStatus | ''
  species: string
  gender: CharacterGender | ''
}

/** Filtros aceitos por GET /episode. */
export interface EpisodeFilters {
  name: string
  /** Código completo ou parcial: "S02", "S03E07", "E01". */
  episode: string
}
