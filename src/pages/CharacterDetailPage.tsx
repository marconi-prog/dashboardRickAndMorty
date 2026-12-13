import { Clapperboard, Dna, Globe, MapPin, Tag, UserRoundX } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { CharacterEpisodes } from '@/components/characters/CharacterEpisodes'
import { GenderIcon } from '@/components/characters/GenderIcon'
import { StatusBadge } from '@/components/characters/StatusBadge'
import { BackLink } from '@/components/ui/BackLink'
import { buttonClasses } from '@/components/ui/buttonClasses'
import { ErrorState } from '@/components/ui/ErrorState'
import { FactList, type Fact } from '@/components/ui/FactList'
import { Portal } from '@/components/ui/Portal'
import { PortalLoader } from '@/components/ui/PortalLoader'
import { SmartImage } from '@/components/ui/SmartImage'
import { StateMessage } from '@/components/ui/StateMessage'
import { useBackTarget } from '@/hooks/useBackTarget'
import { useCharacter } from '@/hooks/useCharacters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { isNotFoundError } from '@/lib/http'
import { genderLabel, placeLabel, pluralize, speciesLabel } from '@/lib/labels'
import { parsePositiveInt } from '@/lib/pagination'
import type { Character } from '@/types/api'

export function CharacterDetailPage() {
  const params = useParams()
  const id = parsePositiveInt(params.id)
  const back = useBackTarget('/personagens', 'Personagens')
  const query = useCharacter(id)
  useDocumentTitle(query.data?.name ?? 'Personagem')

  let content
  if (id === null || (query.isError && isNotFoundError(query.error))) {
    content = (
      <StateMessage
        icon={UserRoundX}
        title="Personagem não encontrado"
        description={`Não existe personagem com o identificador “${params.id}” na API.`}
        action={
          <Link to="/personagens" className={buttonClasses('primary')}>
            Ver todos os personagens
          </Link>
        }
      />
    )
  } else if (query.isError) {
    content = (
      <ErrorState
        title="Não foi possível carregar o personagem"
        error={query.error}
        onRetry={() => void query.refetch()}
        isRetrying={query.isFetching}
      />
    )
  } else if (query.isPending) {
    content = <PortalLoader label="Carregando personagem…" />
  } else {
    content = (
      <>
        <CharacterProfile character={query.data} />
        <CharacterEpisodes character={query.data} />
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

function CharacterProfile({ character }: { character: Character }) {
  const { name, image, status, species, type, gender, origin, location, episode } = character

  const facts: Fact[] = [
    { label: 'Espécie', value: speciesLabel(species), icon: <Dna /> },
    ...(type ? [{ label: 'Tipo', value: type, icon: <Tag /> }] : []),
    { label: 'Gênero', value: genderLabel(gender), icon: <GenderIcon gender={gender} /> },
    { label: 'Origem', value: placeLabel(origin.name), icon: <Globe /> },
    { label: 'Localização atual', value: placeLabel(location.name), icon: <MapPin /> },
    { label: 'Aparições', value: pluralize(episode.length, 'episódio', 'episódios'), icon: <Clapperboard /> },
  ]

  return (
    <section className="grid items-center gap-8 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-panel/70 p-5 sm:p-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-12">
      <div className="relative isolate mx-auto w-full max-w-72 p-8 md:max-w-none md:p-9">
        <Portal className="absolute inset-0 -z-10" speed={30} />
        <SmartImage
          src={image}
          alt={`Retrato de ${name}`}
          width={300}
          height={300}
          wrapperClassName="aspect-square w-full rounded-full ring-4 ring-void-deep"
        />
      </div>

      <div className="min-w-0">
        <StatusBadge status={status} />
        <h1 className="display-title mt-3 text-[2.75rem] text-balance text-ink sm:text-6xl">{name}</h1>
        <FactList facts={facts} className="mt-6" />
      </div>
    </section>
  )
}
