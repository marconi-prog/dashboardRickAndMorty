import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { isCharacterGender, isCharacterStatus, isSpeciesOption } from '@/lib/labels'
import { getCharacter, getCharacters, getCharactersByIds } from '@/services/characters'
import type { Character, CharacterFilters } from '@/types/api'
import { useCachedItem } from './useCachedItem'
import { useListSearchParams } from './useListSearchParams'

export const EMPTY_CHARACTER_FILTERS: CharacterFilters = { name: '', status: '', species: '', gender: '' }

export const characterKeys = {
  all: ['characters'] as const,
  lists: () => [...characterKeys.all, 'list'] as const,
  list: (filters: CharacterFilters, page: number) => [...characterKeys.lists(), filters, page] as const,
  detail: (id: number | null) => [...characterKeys.all, 'detail', id] as const,
  many: (ids: number[]) => [...characterKeys.all, 'many', ids] as const,
}

const LISTS_KEY = characterKeys.lists()

const FILTER_KEYS = ['name', 'status', 'species', 'gender'] as const

/** Filtros da tela de personagens lidos (e validados) a partir da URL. */
export function useCharacterFilters() {
  const params = useListSearchParams(FILTER_KEYS)
  const { values } = params

  const filters = useMemo<CharacterFilters>(
    () => ({
      name: values.name,
      status: isCharacterStatus(values.status) ? values.status : '',
      species: isSpeciesOption(values.species) ? values.species : '',
      gender: isCharacterGender(values.gender) ? values.gender : '',
    }),
    [values],
  )

  return { ...params, filters }
}

export function useCharacters(filters: CharacterFilters, page: number) {
  return useQuery({
    queryKey: characterKeys.list(filters, page),
    queryFn: ({ signal }) => getCharacters(filters, page, signal),
    // Mantém a página anterior visível enquanto a próxima carrega.
    placeholderData: keepPreviousData,
  })
}

export function useCharacter(id: number | null) {
  const findCached = useCachedItem<Character>(LISTS_KEY)

  return useQuery<Character>({
    queryKey: characterKeys.detail(id),
    queryFn: id === null ? skipToken : ({ signal }) => getCharacter(id, signal),
    placeholderData: () => findCached(id),
  })
}

export function useCharactersByIds(ids: number[]) {
  return useQuery({
    queryKey: characterKeys.many(ids),
    queryFn: ids.length === 0 ? skipToken : ({ signal }) => getCharactersByIds(ids, signal),
  })
}
