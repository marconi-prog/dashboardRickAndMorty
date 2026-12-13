import { useLocation } from 'react-router'

export interface BackState {
  from: string
  label: string
}

function isBackState(value: unknown): value is BackState {
  return (
    typeof value === 'object' &&
    value !== null &&
    'from' in value &&
    'label' in value &&
    typeof value.from === 'string' &&
    typeof value.label === 'string' &&
    value.from.startsWith('/')
  )
}

/**
 * Destino do link "voltar" das telas de detalhe. Quando o usuário chega por
 * uma listagem, volta para ela com os mesmos filtros e página.
 */
export function useBackTarget(fallbackTo: string, fallbackLabel: string): BackState {
  const { state } = useLocation()
  return isBackState(state) ? state : { from: fallbackTo, label: fallbackLabel }
}
