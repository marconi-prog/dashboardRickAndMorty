import { RotateCw, TriangleAlert } from 'lucide-react'
import { Link, useRouteError } from 'react-router'
import { Button } from '@/components/ui/Button'
import { buttonClasses } from '@/components/ui/buttonClasses'
import { StateMessage } from '@/components/ui/StateMessage'

/** Exibido quando uma tela falha ao renderizar, sem derrubar o restante da aplicação. */
export function RouteErrorPage() {
  const error = useRouteError()
  const detail = error instanceof Error ? error.message : undefined

  return (
    <StateMessage
      tone="danger"
      role="alert"
      icon={TriangleAlert}
      title="Esta tela não pôde ser exibida"
      description={
        <>
          <p>Recarregue a página para tentar de novo. Se o problema continuar, volte para a lista de personagens.</p>
          {detail && <p className="mt-3 text-sm text-haze">Detalhe técnico: {detail}</p>}
        </>
      }
      action={
        <>
          <Button variant="primary" onClick={() => window.location.reload()}>
            <RotateCw className="size-4" />
            Recarregar a página
          </Button>
          <Link to="/personagens" className={buttonClasses('secondary')}>
            Ir para personagens
          </Link>
        </>
      }
      className="mt-6"
    />
  )
}
