import { useEffect, useEffectEvent, useState } from 'react'
import { useDebouncedValue } from './useDebouncedValue'

/**
 * Campo de texto que responde imediatamente ao usuário, mas só grava
 * o valor na URL (e dispara a busca na API) após uma pausa na digitação.
 *
 * @param committed valor atual na URL
 * @param commit    função que grava um novo valor na URL
 */
export function useSearchInput(committed: string, commit: (value: string) => void, delay = 400) {
  const [input, setInput] = useState(committed)
  const [lastCommitted, setLastCommitted] = useState(committed)

  // A URL mudou por fora (voltar do navegador, limpar filtros): reflete no campo.
  if (committed !== lastCommitted) {
    setLastCommitted(committed)
    if (committed !== input.trim()) setInput(committed)
  }

  const debounced = useDebouncedValue(input, delay)

  const onSettled = useEffectEvent((value: string) => {
    if (value !== committed) commit(value)
  })

  useEffect(() => {
    onSettled(debounced.trim())
  }, [debounced])

  return [input, setInput] as const
}
