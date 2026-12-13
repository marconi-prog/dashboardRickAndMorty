import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { Paginated } from '@/types/api'
import { ErrorState } from './ErrorState'

interface ListContentProps<T> {
  query: UseQueryResult<Paginated<T>>
  skeleton: ReactNode
  errorTitle: string
  empty: ReactNode
  children: (data: Paginated<T>) => ReactNode
}

/**
 * Decide qual estado de uma listagem paginada exibir:
 * carregando, erro, sem resultados ou a lista em si.
 */
export function ListContent<T>({ query, skeleton, errorTitle, empty, children }: ListContentProps<T>) {
  if (query.isPending) return skeleton

  if (query.isError) {
    return (
      <ErrorState
        title={errorTitle}
        error={query.error}
        onRetry={() => void query.refetch()}
        isRetrying={query.isFetching}
      />
    )
  }

  const { data, isPlaceholderData } = query

  // Durante uma nova busca, o resultado anterior vazio não deve parecer definitivo.
  if (data.results.length === 0) return isPlaceholderData ? skeleton : empty

  return (
    <div
      aria-busy={isPlaceholderData}
      className={cn('transition-opacity duration-300', isPlaceholderData && 'pointer-events-none opacity-45')}
    >
      {children(data)}
    </div>
  )
}
