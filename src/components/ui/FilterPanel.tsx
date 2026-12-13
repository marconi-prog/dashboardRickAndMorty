import { FilterX } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Button } from './Button'

interface FilterPanelProps {
  children: ReactNode
  hasActiveFilters: boolean
  onClear: () => void
  note?: ReactNode
  className?: string
}

/** Moldura comum aos formulários de busca das telas de listagem. */
export function FilterPanel({ children, hasActiveFilters, onClear, note, className }: FilterPanelProps) {
  return (
    <section
      aria-label="Busca e filtros"
      className={cn('rounded-[var(--radius-panel)] border border-line bg-panel/70 p-4 sm:p-5', className)}
    >
      <form role="search" onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-4">
        <div className="grid items-end gap-3 sm:gap-4">{children}</div>
        {(note || hasActiveFilters) && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-haze">{note}</div>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={onClear}>
                <FilterX className="size-4" />
                Limpar filtros
              </Button>
            )}
          </div>
        )}
      </form>
    </section>
  )
}
