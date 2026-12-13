import type { Character, CharacterFilters, Paginated } from '@/types/api'
import { fetchById, fetchByIds, fetchPage } from './resource'

/** GET /character?page=N&name=&status=&species=&gender= */
export function getCharacters(
  filters: CharacterFilters,
  page: number,
  signal?: AbortSignal,
): Promise<Paginated<Character>> {
  return fetchPage<Character>('character', page, { ...filters }, signal)
}

/** GET /character/{id} */
export function getCharacter(id: number, signal?: AbortSignal): Promise<Character> {
  return fetchById<Character>('character', id, signal)
}

/** GET /character/{id1},{id2},... */
export function getCharactersByIds(ids: number[], signal?: AbortSignal): Promise<Character[]> {
  return fetchByIds<Character>('character', ids, signal)
}
