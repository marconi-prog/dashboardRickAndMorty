import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { getPageFromUrl } from '@/lib/pagination'
import type { PageInfo } from '@/types/api'
import { Button } from './Button'

interface PaginationProps {
  info: PageInfo
  page: number
  onPageChange: (page: number) => void
  isFetching?: boolean
  className?: string
}

/**
 * Navegação entre páginas baseada nos metadados da API:
 * "Anterior" e "Próxima" só ficam ativos quando info.prev / info.next existem,
 * e a página de destino é lida da própria URL devolvida pela API.
 */
export function Pagination({ info, page, onPageChange, isFetching, className }: PaginationProps) {
  const prevPage = getPageFromUrl(info.prev)
  const nextPage = getPageFromUrl(info.next)

  if (info.pages <= 1) return null

  return (
    <nav
      aria-label="Paginação"
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel/60 p-2',
        className,
      )}
    >
      <div className="flex gap-1.5">
        <Button
          variant="ghost"
          className="w-11 px-0"
          onClick={() => onPageChange(1)}
          disabled={prevPage === null || isFetching}
          aria-label="Primeira página"
          title="Primeira página"
        >
          <ChevronsLeft className="size-5" />
        </Button>
        <Button
          onClick={() => prevPage !== null && onPageChange(prevPage)}
          disabled={prevPage === null || isFetching}
          aria-label="Página anterior"
        >
          <ChevronLeft className="size-5 -ml-1" />
          <span className="hidden sm:inline">Anterior</span>
        </Button>
      </div>

      <p className="text-sm text-mist tabular-nums" aria-live="polite">
        Página <strong className="font-semibold text-ink">{page.toLocaleString('pt-BR')}</strong> de{' '}
        {info.pages.toLocaleString('pt-BR')}
      </p>

      <div className="flex gap-1.5">
        <Button
          onClick={() => nextPage !== null && onPageChange(nextPage)}
          disabled={nextPage === null || isFetching}
          aria-label="Próxima página"
        >
          <span className="hidden sm:inline">Próxima</span>
          <ChevronRight className="size-5 -mr-1" />
        </Button>
        <Button
          variant="ghost"
          className="w-11 px-0"
          onClick={() => onPageChange(info.pages)}
          disabled={nextPage === null || isFetching}
          aria-label="Última página"
          title="Última página"
        >
          <ChevronsRight className="size-5" />
        </Button>
      </div>
    </nav>
  )
}
