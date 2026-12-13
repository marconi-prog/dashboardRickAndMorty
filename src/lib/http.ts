export const API_BASE_URL = 'https://rickandmortyapi.com/api'

export type ApiErrorKind = 'network' | 'not-found' | 'rate-limit' | 'server' | 'unknown'

/** Erro normalizado para qualquer falha na comunicação com a API. */
export class ApiError extends Error {
  readonly status: number | null
  readonly kind: ApiErrorKind

  constructor(message: string, status: number | null, kind: ApiErrorKind) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.kind = kind
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

export function isNotFoundError(error: unknown): boolean {
  return isApiError(error) && error.kind === 'not-found'
}

type QueryParams = Record<string, string | number | null | undefined>

function buildUrl(path: string, params: QueryParams = {}): string {
  const url = new URL(`${API_BASE_URL}/${path}`)

  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) continue
    const text = String(value).trim()
    if (text !== '') url.searchParams.set(key, text)
  }

  return url.toString()
}

function kindFromStatus(status: number): ApiErrorKind {
  if (status === 404) return 'not-found'
  if (status === 429) return 'rate-limit'
  if (status >= 500) return 'server'
  return 'unknown'
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json()
    if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') {
      return body.error
    }
  } catch {
    // Corpo vazio ou não-JSON: usa a mensagem padrão abaixo.
  }
  return `A API respondeu com o status ${response.status}.`
}

/**
 * Faz um GET na Rick and Morty API e devolve o JSON tipado.
 * Lança ApiError para falhas de rede e respostas fora da faixa 2xx.
 */
export async function apiGet<T>(path: string, params?: QueryParams, signal?: AbortSignal): Promise<T> {
  let response: Response

  try {
    response = await fetch(buildUrl(path, params), {
      signal,
      headers: { Accept: 'application/json' },
    })
  } catch (error) {
    // Cancelamentos (troca rápida de filtro, desmontagem) seguem como AbortError.
    if (signal?.aborted) throw error
    throw new ApiError('Não foi possível conectar à Rick and Morty API.', null, 'network')
  }

  if (!response.ok) {
    const message = await readErrorMessage(response)
    throw new ApiError(message, response.status, kindFromStatus(response.status))
  }

  return (await response.json()) as T
}
