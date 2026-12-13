import { Portal } from './Portal'

/** Indicador de carregamento usado em telas de detalhe. */
export function PortalLoader({ label }: { label: string }) {
  return (
    <div role="status" className="flex animate-fade flex-col items-center justify-center gap-5 py-24">
      <Portal className="size-20" speed={2.5} />
      <p className="text-mist">{label}</p>
    </div>
  )
}
