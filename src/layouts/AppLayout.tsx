import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { MobileHeader } from '@/components/layout/MobileHeader'
import { Sidebar } from '@/components/layout/Sidebar'

export function AppLayout() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-dvh">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-portal px-4 py-2 font-semibold text-void-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Sidebar />
      <MobileHeader />
      <main id="conteudo" className="lg:pl-72">
        {/* A chave pelo caminho reinicia a animação de entrada a cada troca de tela. */}
        <div key={pathname} className="mx-auto max-w-7xl animate-enter px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>
      <ScrollRestoration />
    </div>
  )
}
