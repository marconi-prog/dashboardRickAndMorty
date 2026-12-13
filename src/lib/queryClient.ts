import { QueryClient } from '@tanstack/react-query'
import { isApiError } from './http'

/*
 * A Rick and Morty API limita requisições em rajada (HTTP 429 com
 * "retry-after" de alguns segundos). Como essa resposta não traz cabeçalhos
 * CORS, o navegador a entrega como falha de rede. Por isso as novas tentativas
 * esperam 1 s, 2 s e 4 s, cobrindo a janela de bloqueio.
 */
const MAX_RETRIES = 3

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Os dados da API mudam raramente: evita refazer requisições à toa.
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      refetchOnWindowFocus: false,
      // Sem conexão, a consulta falha e mostra o estado de erro em vez de
      // ficar pausada indefinidamente no carregamento.
      networkMode: 'always',
      retry: (failureCount, error) => {
        // "Não encontrado" é uma resposta definitiva; repetir não muda nada.
        if (isApiError(error) && error.kind === 'not-found') return false
        if (typeof navigator !== 'undefined' && !navigator.onLine) return false
        return failureCount < MAX_RETRIES
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 4000),
    },
  },
})
