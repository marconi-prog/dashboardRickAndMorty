import { cn } from '@/lib/cn'
import { statusLabel } from '@/lib/labels'
import type { CharacterStatus } from '@/types/api'

const DOT: Record<CharacterStatus, string> = {
  Alive: 'bg-portal shadow-[0_0_0_3px_rgb(151_206_76/0.25)]',
  Dead: 'bg-flesh',
  unknown: 'bg-haze',
}

const TEXT: Record<CharacterStatus, string> = {
  Alive: 'text-portal-glow',
  Dead: 'text-flesh',
  unknown: 'text-mist',
}

interface StatusBadgeProps {
  status: CharacterStatus
  /** "overlay" é usado sobre a foto do personagem. */
  variant?: 'inline' | 'overlay'
  className?: string
}

export function StatusBadge({ status, variant = 'inline', className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold',
        variant === 'overlay' ? 'bg-void-deep/80 backdrop-blur-md' : 'bg-panel-raised',
        className,
      )}
    >
      <span className={cn('size-2 rounded-full', DOT[status])} aria-hidden="true" />
      <span className={TEXT[status]}>
        <span className="sr-only">Status: </span>
        {statusLabel(status)}
      </span>
    </span>
  )
}
