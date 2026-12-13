import { ChevronRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router'
import type { BackState } from '@/hooks/useBackTarget'
import { airDateToIso, formatAirDate, parseEpisodeCode } from '@/lib/episode'
import { pluralize } from '@/lib/labels'
import type { Episode } from '@/types/api'
import { EpisodeCode } from './EpisodeCode'

interface EpisodeRowProps {
  episode: Episode
  backState?: BackState
}

export function EpisodeRow({ episode, backState }: EpisodeRowProps) {
  const { id, name, episode: code, air_date: airDate, characters } = episode
  const parsed = parseEpisodeCode(code)

  return (
    <Link
      to={`/episodios/${id}`}
      state={backState}
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 rounded-[var(--radius-card)] border border-line bg-panel px-4 py-4 transition-[border-color,background-color] duration-300 hover:border-morty/45 hover:bg-panel-raised/70 md:grid-cols-[6rem_minmax(0,1fr)_5.5rem_5.5rem_10rem_1.25rem] md:px-5"
    >
      <EpisodeCode code={code} className="justify-self-start" />

      <div className="min-w-0">
        <h3 className="truncate text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-morty">
          {name}
        </h3>
        <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-mist">
          <UsersRound className="size-3.5 text-haze" aria-hidden="true" />
          {pluralize(characters.length, 'personagem', 'personagens')}
        </p>
      </div>

      <ChevronRight
        className="size-5 text-haze transition-transform group-hover:translate-x-0.5 group-hover:text-morty md:order-last"
        aria-hidden="true"
      />

      <dl className="col-span-full grid grid-cols-[auto_auto_1fr] gap-x-6 border-t border-line/70 pt-3 text-sm md:col-span-1 md:contents">
        <div>
          <dt className="text-xs text-haze">Temporada</dt>
          <dd className="font-semibold text-ink tabular-nums">{parsed?.season ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-xs text-haze">Episódio</dt>
          <dd className="font-semibold text-ink tabular-nums">{parsed?.number ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-xs text-haze">Data de exibição</dt>
          <dd className="font-medium text-ink">
            <time dateTime={airDateToIso(airDate)}>{formatAirDate(airDate, 'short')}</time>
          </dd>
        </div>
      </dl>
    </Link>
  )
}
