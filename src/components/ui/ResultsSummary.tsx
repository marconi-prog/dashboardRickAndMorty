import { LoaderCircle } from 'lucide-react'

interface ResultsSummaryProps {
  text: string | null
  isUpdating: boolean
}

/** Linha com a contagem de resultados; anuncia mudanças para leitores de tela. */
export function ResultsSummary({ text, isUpdating }: ResultsSummaryProps) {
  return (
    <div className="flex min-h-7 items-center gap-3 text-sm" aria-live="polite">
      {text && <p className="font-medium text-mist">{text}</p>}
      {isUpdating && (
        <span className="inline-flex items-center gap-1.5 text-portal">
          <LoaderCircle className="size-4 animate-spin" />
          Atualizando
        </span>
      )}
    </div>
  )
}
