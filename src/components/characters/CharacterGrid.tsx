import { Skeleton } from '@/components/ui/Skeleton'
import type { BackState } from '@/hooks/useBackTarget'
import type { Character } from '@/types/api'
import { CharacterCard } from './CharacterCard'

const GRID = 'grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'

interface CharacterGridProps {
  characters: Character[]
  backState?: BackState
}

export function CharacterGrid({ characters, backState }: CharacterGridProps) {
  return (
    <ul className={GRID}>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} backState={backState} />
        </li>
      ))}
    </ul>
  )
}

export function CharacterGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-label="Carregando personagens">
      <ul className={GRID} aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li
            key={index}
            className="flex gap-4 overflow-hidden rounded-[var(--radius-card)] border border-line bg-panel p-3 sm:flex-col sm:gap-0 sm:p-0"
          >
            <Skeleton className="size-28 shrink-0 rounded-xl sm:aspect-square sm:size-auto sm:w-full sm:rounded-none" />
            <div className="flex flex-1 flex-col gap-2.5 sm:p-4">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="mt-3 h-3 w-1/3" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-4 w-3/5" />
            </div>
          </li>
        ))}
      </ul>
      <span className="sr-only">Carregando personagens…</span>
    </div>
  )
}
