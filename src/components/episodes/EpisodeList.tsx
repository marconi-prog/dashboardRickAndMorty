import { Skeleton } from '@/components/ui/Skeleton'
import type { BackState } from '@/hooks/useBackTarget'
import type { Episode } from '@/types/api'
import { EpisodeRow } from './EpisodeRow'

interface EpisodeListProps {
  episodes: Episode[]
  backState?: BackState
}

export function EpisodeList({ episodes, backState }: EpisodeListProps) {
  return (
    <ul className="flex flex-col gap-2.5">
      {episodes.map((episode) => (
        <li key={episode.id}>
          <EpisodeRow episode={episode} backState={backState} />
        </li>
      ))}
    </ul>
  )
}

export function EpisodeListSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-label="Carregando episódios">
      <ul className="flex flex-col gap-2.5" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li
            key={index}
            className="grid grid-cols-[auto_1fr] items-center gap-4 rounded-[var(--radius-card)] border border-line bg-panel px-4 py-4 md:grid-cols-[6rem_1fr_5.5rem_5.5rem_10rem] md:px-5"
          >
            <Skeleton className="h-8 w-20" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-3.5 w-28" />
            </div>
            <Skeleton className="hidden h-9 w-14 md:block" />
            <Skeleton className="hidden h-9 w-14 md:block" />
            <Skeleton className="hidden h-9 w-28 md:block" />
          </li>
        ))}
      </ul>
      <span className="sr-only">Carregando episódios…</span>
    </div>
  )
}
