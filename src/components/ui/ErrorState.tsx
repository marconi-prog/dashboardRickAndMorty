import { RotateCw, ServerCrash, TriangleAlert, WifiOff } from 'lucide-react'
import type { ReactNode } from 'react'
import { isApiError } from '@/lib/http'
import { Button } from './Button'
import { StateMessage } from './StateMessage'

interface ErrorStateProps {
  title: string
  error: unknown
  onRetry?: () => void
  isRetrying?: boolean
  extraAction?: ReactNode
}

function describe(error: unknown) {
  if (isApiError(error)) {
    switch (error.kind) {
      case 'network':
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          return {
            icon: WifiOff,
            text: 'Você está sem conexão com a internet. Reconecte-se e tente novamente.',
          }
        }
        return {
          icon: WifiOff,
          text: 'Não houve resposta da Rick and Morty API. Verifique sua conexão com a internet ou aguarde alguns segundos, já que a API limita requisições em sequência, e tente novamente.',
        }
      case 'rate-limit':
        return {
          icon: TriangleAlert,
          text: 'A API recebeu muitas requisições em pouco tempo. Aguarde alguns segundos e tente novamente.',
        }
      case 'server':
        return {
          icon: ServerCrash,
          text: `A Rick and Morty API está instável no momento (status ${error.status}). Tente novamente em instantes.`,
        }
      default:
        return { icon: TriangleAlert, text: error.message }
    }
  }
  return { icon: TriangleAlert, text: 'Ocorreu um erro inesperado ao processar a resposta da API.' }
}

export function ErrorState({ title, error, onRetry, isRetrying, extraAction }: ErrorStateProps) {
  const { icon, text } = describe(error)

  return (
    <StateMessage
      tone="danger"
      role="alert"
      icon={icon}
      title={title}
      description={text}
      action={
        <>
          {onRetry && (
            <Button variant="primary" onClick={onRetry} disabled={isRetrying}>
              <RotateCw className={isRetrying ? 'size-4 animate-spin' : 'size-4'} />
              {isRetrying ? 'Tentando…' : 'Tentar novamente'}
            </Button>
          )}
          {extraAction}
        </>
      }
    />
  )
}
