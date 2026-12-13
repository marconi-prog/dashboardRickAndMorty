import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { isValidEpisodeCodeQuery, normalizeEpisodeCodeQuery } from '@/lib/episode'
import { getEpisode, getEpisodes, getEpisodesByIds } from '@/services/episodes'
import type { Episode, EpisodeFilters } from '@/types/api'
import { useCachedItem } from './useCachedItem'
import { useListSearchParams } from './useListSearchParams'

export const EMPTY_EPISODE_FILTERS: EpisodeFilters = { name: '', episode: '' }

export const episodeKeys = {
  all: ['episodes'] as const,
  lists: () => [...episodeKeys.all, 'list'] as const,
  list: (filters: EpisodeFilters, page: number) => [...episodeKeys.lists(), filters, page] as const,
  detail: (id: number | null) => [...episodeKeys.all, 'detail', id] as const,
  many: (ids: number[]) => [...episodeKeys.all, 'many', ids] as const,
}

const LISTS_KEY = episodeKeys.lists()

const FILTER_KEYS = ['name', 'episode'] as const

/** Filtros da tela de episódios lidos (e validados) a partir da URL. */
export function useEpisodeFilters() {
  const params = useListSearchParams(FILTER_KEYS)
  const { values } = params

  const filters = useMemo<EpisodeFilters>(() => {
    const code = normalizeEpisodeCodeQuery(values.episode)
    return { name: values.name, episode: isValidEpisodeCodeQuery(code) ? code : '' }
  }, [values])

  return { ...params, filters }
}

export function useEpisodes(filters: EpisodeFilters, page: number) {
  return useQuery({
    queryKey: episodeKeys.list(filters, page),
    queryFn: ({ signal }) => getEpisodes(filters, page, signal),
    placeholderData: keepPreviousData,
  })
}

export function useEpisode(id: number | null) {
  const findCached = useCachedItem<Episode>(LISTS_KEY)

  return useQuery<Episode>({
    queryKey: episodeKeys.detail(id),
    queryFn: id === null ? skipToken : ({ signal }) => getEpisode(id, signal),
    placeholderData: () => findCached(id),
  })
}

export function useEpisodesByIds(ids: number[]) {
  return useQuery({
    queryKey: episodeKeys.many(ids),
    queryFn: ids.length === 0 ? skipToken : ({ signal }) => getEpisodesByIds(ids, signal),
  })
}
