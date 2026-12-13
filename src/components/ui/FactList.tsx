import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface Fact {
  label: string
  value: ReactNode
  /** Ícone já renderizado, por exemplo <Globe />. */
  icon: ReactNode
}

/** Lista de atributos (rótulo e valor) usada nas telas de detalhe. */
export function FactList({ facts, className }: { facts: Fact[]; className?: string }) {
  const lastIndex = facts.length - 1

  return (
    <dl
      className={cn(
        'grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2',
        className,
      )}
    >
      {facts.map(({ label, value, icon }, index) => (
        <div
          key={label}
          className={cn(
            'flex gap-3 bg-panel px-4 py-3.5',
            // Com número ímpar de itens, o último ocupa a linha inteira.
            facts.length % 2 === 1 && index === lastIndex && 'sm:col-span-2',
          )}
        >
          <span className="mt-0.5 shrink-0 text-haze [&_svg]:size-4" aria-hidden="true">
            {icon}
          </span>
          <div className="min-w-0">
            <dt className="text-xs text-haze">{label}</dt>
            <dd className="font-medium break-words text-ink">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
