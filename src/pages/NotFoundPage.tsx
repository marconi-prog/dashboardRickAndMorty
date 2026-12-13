import { Link, useLocation } from 'react-router'
import { buttonClasses } from '@/components/ui/buttonClasses'
import { Portal } from '@/components/ui/Portal'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Página não encontrada')
  const { pathname } = useLocation()

  return (
    <section className="flex flex-col items-center py-16 text-center sm:py-24">
      <Portal className="size-40 sm:size-52" speed={12} />
      <h1 className="display-title mt-10 text-5xl text-ink sm:text-6xl">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-pretty text-mist">
        O endereço <code className="rounded bg-panel-raised px-1.5 py-0.5 text-ink">{pathname}</code> não corresponde
        a nenhuma tela do dashboard.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/personagens" className={buttonClasses('primary')}>
          Ver personagens
        </Link>
        <Link to="/episodios" className={buttonClasses('secondary')}>
          Ver episódios
        </Link>
      </div>
    </section>
  )
}
