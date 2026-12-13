import { Link } from 'react-router'
import { Portal } from '@/components/ui/Portal'
import { cn } from '@/lib/cn'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3 rounded-xl" aria-label="Rick and Morty Dashboard, ir para o início">
      <Portal className={cn('shrink-0', compact ? 'size-8' : 'size-11')} speed={14} />
      <span className="flex flex-col leading-none">
        <span className={cn('font-bold tracking-tight text-ink [font-stretch:85%]', compact ? 'text-lg' : 'text-xl')}>
          Rick and Morty
        </span>
        {!compact && <span className="mt-1 text-sm text-mist">Dashboard do multiverso</span>}
      </span>
    </Link>
  )
}
