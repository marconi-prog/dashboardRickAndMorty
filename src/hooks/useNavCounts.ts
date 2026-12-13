import { EMPTY_CHARACTER_FILTERS, useCharacters } from './useCharacters'
import { EMPTY_EPISODE_FILTERS, useEpisodes } from './useEpisodes'

/**
 * Totais exibidos na navegação, lidos de info.count da primeira página sem filtros.
 * As consultas são as mesmas das listagens, então o cache é compartilhado.
 */
export function useNavCounts() {
  const characters = useCharacters(EMPTY_CHARACTER_FILTERS, 1)
  const episodes = useEpisodes(EMPTY_EPISODE_FILTERS, 1)

  return {
    characters: characters.data?.info.count,
    episodes: episodes.data?.info.count,
  }
}
