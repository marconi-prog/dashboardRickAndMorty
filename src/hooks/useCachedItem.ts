import { useQueryClient, type QueryKey } from '@tanstack/react-query'
import { useCallback } from 'react'
import type { Paginated } from '@/types/api'

/**
 * Procura um item já carregado em alguma lista paginada do cache.
 * Usado como placeholder na tela de detalhe: o conteúdo aparece na hora
 * enquanto a requisição do item completo é feita em segundo plano.
 */
export function useCachedItem<T extends { id: number }>(listKey: QueryKey) {
  const queryClient = useQueryClient()

  return useCallback(
    (id: number | null): T | undefined => {
      if (id === null) return undefined
      for (const [, data] of queryClient.getQueriesData<Paginated<T>>({ queryKey: listKey })) {
        const item = data?.results.find((result) => result.id === id)
        if (item) return item
      }
      return undefined
    },
    [queryClient, listKey],
  )
}
