import { EpisodeList, EpisodeListSkeleton } from '@/components/episodes/EpisodeList'
import { ErrorState } from '@/components/ui/ErrorState'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEpisodesByIds } from '@/hooks/useEpisodes'
import { pluralize } from '@/lib/labels'
import { getIdsFromUrls } from '@/lib/pagination'
import type { Character } from '@/types/api'

/** Episódios em que o personagem aparece, buscados em uma única requisição. */
export function CharacterEpisodes({ character }: { character: Character }) {
  const ids = getIdsFromUrls(character.episode)
  const query = useEpisodesByIds(ids)

  return (
    <section aria-labelledby="character-episodes" className="mt-10">
      <div id="character-episodes">
        <SectionHeading
          title="Episódios em que aparece"
          count={pluralize(ids.length, 'episódio', 'episódios')}
        />
      </div>

      {query.isPending && <EpisodeListSkeleton count={Math.min(ids.length, 5)} />}
      {query.isError && (
        <ErrorState
          title="Não foi possível carregar os episódios"
          error={query.error}
          onRetry={() => void query.refetch()}
          isRetrying={query.isFetching}
        />
      )}
      {query.isSuccess && (
        <EpisodeList
          episodes={query.data}
          backState={{ from: `/personagens/${character.id}`, label: character.name }}
        />
      )}
    </section>
  )
}
