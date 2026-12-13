import { apiGet, isNotFoundError } from '@/lib/http'
import type { Paginated } from '@/types/api'

/**
 * Funções genéricas reutilizadas pelos serviços de personagens e episódios.
 * A API segue o mesmo formato para todos os recursos:
 *   GET /{recurso}?page=N&filtro=valor  -> lista paginada
 *   GET /{recurso}/{id}                 -> um item
 *   GET /{recurso}/{id1},{id2},...      -> vários itens
 */
export type ResourceName = 'character' | 'episode'

function emptyPage<T>(): Paginated<T> {
  return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] }
}

export async function fetchPage<T>(
  resource: ResourceName,
  page: number,
  filters: Record<string, string>,
  signal?: AbortSignal,
): Promise<Paginated<T>> {
  try {
    return await apiGet<Paginated<T>>(resource, { ...filters, page }, signal)
  } catch (error) {
    // A API responde 404 ("There is nothing here") quando a busca não encontra
    // resultados ou a página não existe. Para a interface isso é uma lista vazia.
    if (isNotFoundError(error)) return emptyPage<T>()
    throw error
  }
}

export function fetchById<T>(resource: ResourceName, id: number, signal?: AbortSignal): Promise<T> {
  return apiGet<T>(`${resource}/${id}`, undefined, signal)
}

export async function fetchByIds<T>(resource: ResourceName, ids: number[], signal?: AbortSignal): Promise<T[]> {
  if (ids.length === 0) return []
  // Com um único id a API devolve um objeto; com vários, um array.
  const data = await apiGet<T | T[]>(`${resource}/${ids.join(',')}`, undefined, signal)
  return Array.isArray(data) ? data : [data]
}
