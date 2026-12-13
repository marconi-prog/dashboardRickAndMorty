import { CalendarDays, Clapperboard, Layers, TvMinimalPlay, UsersRound } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { CharacterGrid, CharacterGridSkeleton } from '@/components/characters/CharacterGrid'
import { EpisodeCode } from '@/components/episodes/EpisodeCode'
import { PageHeader } from '@/components/layout/PageHeader'
import { BackLink } from '@/components/ui/BackLink'
import { buttonClasses } from '@/components/ui/buttonClasses'
import { ErrorState } from '@/components/ui/ErrorState'
import { FactList, type Fact } from '@/components/ui/FactList'
import { PortalLoader } from '@/components/ui/PortalLoader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StateMessage } from '@/components/ui/StateMessage'
import { useBackTarget } from '@/hooks/useBackTarget'
import { useCharactersByIds } from '@/hooks/useCharacters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useEpisode } from '@/hooks/useEpisodes'
import { airDateToIso, formatAirDate, parseEpisodeCode } from '@/lib/episode'
import { isNotFoundError } from '@/lib/http'
import { pluralize } from '@/lib/labels'
import { getIdsFromUrls, parsePositiveInt } from '@/lib/pagination'
import type { Episode } from '@/types/api'

export function EpisodeDetailPage() {
  const params = useParams()
  const id = parsePositiveInt(params.id)
  const back = useBackTarget('/episodios', 'Episódios')
  const query = useEpisode(id)
  useDocumentTitle(query.data ? `${query.data.episode} ${query.data.name}` : 'Episódio')

  let content
  if (id === null || (query.isError && isNotFoundError(query.error))) {
    content = (
      <StateMessage
        icon={TvMinimalPlay}
        title="Episódio não encontrado"
        description={`Não existe episódio com o identificador “${params.id}” na API.`}
        action={
          <Link to="/episodios" className={buttonClasses('primary')}>
            Ver todos os episódios
          </Link>
        }
      />
    )
  } else if (query.isError) {
    content = (
      <ErrorState
        title="Não foi possível carregar o episódio"
        error={query.error}
        onRetry={() => void query.refetch()}
        isRetrying={query.isFetching}
      />
    )
  } else if (query.isPending) {
    content = <PortalLoader label="Carregando episódio…" />
  } else {
    content = (
      <>
        <EpisodeHeader episode={query.data} />
        <EpisodeCast episode={query.data} />
      </>
    )
  }

  return (
    <div>
      <div className="mb-5">
        <BackLink to={back.from} label={back.label} />
      </div>
      {content}
    </div>
  )
}

function EpisodeHeader({ episode }: { episode: Episode }) {
  const parsed = parseEpisodeCode(episode.episode)

  const facts: Fact[] = [
    { label: 'Temporada', value: parsed?.season ?? 'Não informada', icon: <Layers /> },
    { label: 'Episódio', value: parsed?.number ?? 'Não informado', icon: <Clapperboard /> },
    {
      label: 'Data de exibição',
      value: <time dateTime={airDateToIso(episode.air_date)}>{formatAirDate(episode.air_date)}</time>,
      icon: <CalendarDays />,
    },
    { label: 'Elenco', value: pluralize(episode.characters.length, 'personagem', 'personagens'), icon: <UsersRound /> },
  ]

  return (
    <PageHeader title={episode.name} kicker={<EpisodeCode code={episode.episode} size="lg" />}>
      <FactList facts={facts} className="mt-7 max-w-2xl" />
    </PageHeader>
  )
}

function EpisodeCast({ episode }: { episode: Episode }) {
  const ids = getIdsFromUrls(episode.characters)
  const query = useCharactersByIds(ids)

  return (
    <section aria-labelledby="episode-cast" className="mt-10">
      <div id="episode-cast">
        <SectionHeading title="Personagens do episódio" count={pluralize(ids.length, 'personagem', 'personagens')} />
      </div>

      {query.isPending && <CharacterGridSkeleton count={Math.min(ids.length, 8)} />}
      {query.isError && (
        <ErrorState
          title="Não foi possível carregar os personagens"
          error={query.error}
          onRetry={() => void query.refetch()}
          isRetrying={query.isFetching}
        />
      )}
      {query.isSuccess && (
        <CharacterGrid
          characters={query.data}
          backState={{ from: `/episodios/${episode.id}`, label: `${episode.episode} ${episode.name}` }}
        />
      )}
    </section>
  )
}
