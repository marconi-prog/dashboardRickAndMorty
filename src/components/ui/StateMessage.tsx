import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'neutral' | 'danger'

interface StateMessageProps {
  icon: LucideIcon
  title: string
  description?: ReactNode
  action?: ReactNode
  tone?: Tone
  /** "alert" anuncia erros imediatamente para leitores de tela. */
  role?: 'status' | 'alert'
  className?: string
}

/** Bloco usado para estados vazios, erros e "não encontrado". */
export function StateMessage({
  icon: Icon,
  title,
  description,
  action,
  tone = 'neutral',
  role = 'status',
  className,
}: StateMessageProps) {
  return (
    <div
      role={role}
      className={cn(
        'flex animate-enter flex-col items-center rounded-[var(--radius-panel)] border border-dashed px-6 py-14 text-center',
        tone === 'danger' ? 'border-flesh/40 bg-flesh/[0.04]' : 'border-line-strong bg-panel/40',
        className,
      )}
    >
      <span
        className={cn(
          'mb-5 grid size-14 place-items-center rounded-2xl',
          tone === 'danger' ? 'bg-flesh/12 text-flesh' : 'bg-panel-raised text-portal',
        )}
      >
        <Icon className="size-7" strokeWidth={1.75} />
      </span>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {description && <div className="mt-2 max-w-md text-pretty text-mist">{description}</div>}
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  )
}
