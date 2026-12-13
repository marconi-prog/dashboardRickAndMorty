import { Dna, Globe, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { SmartImage } from '@/components/ui/SmartImage'
import type { BackState } from '@/hooks/useBackTarget'
import { genderLabel, placeLabel, speciesLabel } from '@/lib/labels'
import type { Character } from '@/types/api'
import { GenderIcon } from './GenderIcon'
import { StatusBadge } from './StatusBadge'

interface CharacterCardProps {
  character: Character
  backState?: BackState
}

export function CharacterCard({ character, backState }: CharacterCardProps) {
  const { id, name, image, status, species, gender, origin, location } = character

  return (
    <article className="h-full">
      <Link
        to={`/personagens/${id}`}
        state={backState}
        className="group flex h-full gap-4 overflow-hidden rounded-[var(--radius-card)] border border-line bg-panel p-3 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-portal/50 hover:bg-panel-raised/70 sm:flex-col sm:gap-0 sm:p-0"
      >
        <div className="relative shrink-0">
          <SmartImage
            src={image}
            alt={`Retrato de ${name}`}
            loading="lazy"
            width={300}
            height={300}
            wrapperClassName="size-28 rounded-xl sm:aspect-square sm:size-auto sm:w-full sm:rounded-none"
            className="transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute bottom-3 left-3 hidden sm:block">
            <StatusBadge status={status} variant="overlay" />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col sm:p-4 sm:pt-3.5">
          <StatusBadge status={status} className="mb-1.5 self-start sm:hidden" />
          <h3 className="line-clamp-2 text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-portal-glow">
            {name}
          </h3>
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-mist">
            <span className="inline-flex items-center gap-1.5">
              <Dna className="size-3.5 text-haze" aria-hidden="true" />
              <span className="sr-only">Espécie: </span>
              {speciesLabel(species)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GenderIcon gender={gender} className="size-3.5 text-haze" />
              <span className="sr-only">Gênero: </span>
              {genderLabel(gender)}
            </span>
          </p>

          <dl className="mt-auto grid gap-2 pt-3 text-sm sm:mt-3 sm:border-t sm:border-line/70 sm:pt-3">
            <div className="min-w-0">
              <dt className="flex items-center gap-1.5 text-xs text-haze">
                <Globe className="size-3.5" aria-hidden="true" />
                Origem
              </dt>
              <dd className="truncate text-ink" title={placeLabel(origin.name)}>
                {placeLabel(origin.name)}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="flex items-center gap-1.5 text-xs text-haze">
                <MapPin className="size-3.5" aria-hidden="true" />
                Localização atual
              </dt>
              <dd className="truncate text-ink" title={placeLabel(location.name)}>
                {placeLabel(location.name)}
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  )
}
