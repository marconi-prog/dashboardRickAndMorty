import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { parsePositiveInt } from '@/lib/pagination'

/**
 * Mantém filtros e página na query string (?name=rick&status=Alive&page=2).
 * Assim a busca sobrevive a recarregar a página, pode ser compartilhada por link
 * e os botões voltar/avançar do navegador funcionam.
 */
export function useListSearchParams<K extends string>(keys: readonly K[]) {
  const [searchParams, setSearchParams] = useSearchParams()

  // Guarda a versão mais recente dos parâmetros. Sem isso, duas alterações
  // seguidas (antes de um novo render) partiriam do mesmo estado antigo e a
  // segunda apagaria a primeira.
  const latest = useRef(searchParams)
  useLayoutEffect(() => {
    latest.current = searchParams
  }, [searchParams])

  const values = useMemo(
    () => Object.fromEntries(keys.map((key) => [key, searchParams.get(key) ?? ''])) as Record<K, string>,
    [keys, searchParams],
  )

  const page = parsePositiveInt(searchParams.get('page')) ?? 1
  const hasActiveFilters = keys.some((key) => values[key] !== '')

  const update = useCallback(
    (change: (params: URLSearchParams) => void, replace: boolean) => {
      const next = new URLSearchParams(latest.current)
      change(next)
      latest.current = next
      setSearchParams(next, { replace, preventScrollReset: replace })
    },
    [setSearchParams],
  )

  /** Altera um filtro e volta para a primeira página. */
  const setValue = useCallback(
    (key: K, value: string) => {
      update((params) => {
        const text = value.trim()
        if (text) params.set(key, text)
        else params.delete(key)
        params.delete('page')
      }, true)
    },
    [update],
  )

  /** Troca de página criando uma entrada no histórico do navegador. */
  const setPage = useCallback(
    (nextPage: number) => {
      update((params) => {
        if (nextPage <= 1) params.delete('page')
        else params.set('page', String(nextPage))
      }, false)
    },
    [update],
  )

  const reset = useCallback(() => {
    update((params) => {
      for (const key of [...params.keys()]) params.delete(key)
    }, true)
  }, [update])

  return { values, page, hasActiveFilters, setValue, setPage, reset }
}
