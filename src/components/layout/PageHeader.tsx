import type { ReactNode } from 'react'
import { Portal } from '@/components/ui/Portal'

interface PageHeaderProps {
  title: string
  description?: ReactNode
  /** Conteúdo exibido acima do título, como o código do episódio. */
  kicker?: ReactNode
  children?: ReactNode
}

/** Cabeçalho de página com o portal parcialmente fora do quadro. */
export function PageHeader({ title, description, kicker, children }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden rounded-[var(--radius-panel)] border border-line bg-panel/70 px-5 py-8 sm:px-9 sm:py-11">
      <Portal
        className="absolute -top-12 -right-12 -z-10 size-36 opacity-80 sm:-top-14 sm:size-48 sm:opacity-95 lg:-top-20 lg:-right-14 lg:size-64 xl:size-72"
        speed={40}
      />
      {/* A margem à direita reserva o espaço visível do portal em cada tamanho de tela. */}
      <div className="max-w-3xl pr-14 sm:pr-32 lg:pr-48 xl:pr-56">
        {kicker && <div className="mb-4">{kicker}</div>}
        <h1 className="display-title text-[2.75rem] text-balance text-ink sm:text-7xl">{title}</h1>
        {description && (
          <div className="mt-4 max-w-[52ch] text-base text-pretty text-mist sm:text-lg">{description}</div>
        )}
        {children}
      </div>
    </header>
  )
}
