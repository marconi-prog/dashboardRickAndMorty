import { FilterX, SearchX } from 'lucide-react'
import { Button } from './Button'
import { StateMessage } from './StateMessage'

interface EmptyResultsProps {
  /** Ex.: "Nenhum personagem encontrado". */
  title: string
  searchTerm: string
  page: number
  hasActiveFilters: boolean
  onClear: () => void
  onFirstPage: () => void
}

export function EmptyResults({ title, searchTerm, page, hasActiveFilters, onClear, onFirstPage }: EmptyResultsProps) {
  // A API também responde "sem resultados" para páginas além da última.
  if (page > 1) {
    return (
      <StateMessage
        icon={SearchX}
        title="Esta página não existe"
        description={`A listagem não chega à página ${page}. Volte para a primeira página para continuar.`}
        action={
          <Button variant="primary" onClick={onFirstPage}>
            Ir para a primeira página
          </Button>
        }
      />
    )
  }

  return (
    <StateMessage
      icon={SearchX}
      title={title}
      description={
        searchTerm
          ? `Nada corresponde a “${searchTerm}” com os filtros atuais. Revise a grafia ou remova algum filtro.`
          : 'Nenhum resultado para esta combinação de filtros. Remova algum filtro para ampliar a busca.'
      }
      action={
        hasActiveFilters && (
          <Button variant="primary" onClick={onClear}>
            <FilterX className="size-4" />
            Limpar filtros
          </Button>
        )
      }
    />
  )
}
