import type { Episode, EpisodeFilters, Paginated } from '@/types/api'
import { fetchById, fetchByIds, fetchPage } from './resource'

/** GET /episode?page=N&name=&episode= */
export function getEpisodes(filters: EpisodeFilters, page: number, signal?: AbortSignal): Promise<Paginated<Episode>> {
  return fetchPage<Episode>('episode', page, { ...filters }, signal)
}

/** GET /episode/{id} */
export function getEpisode(id: number, signal?: AbortSignal): Promise<Episode> {
  return fetchById<Episode>('episode', id, signal)
}

/** GET /episode/{id1},{id2},... */
export function getEpisodesByIds(ids: number[], signal?: AbortSignal): Promise<Episode[]> {
  return fetchByIds<Episode>('episode', ids, signal)
}
