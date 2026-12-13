import { cn } from '@/lib/cn'

interface EpisodeCodeProps {
  code: string
  size?: 'md' | 'lg'
  className?: string
}

/** Código do episódio (S01E01) destacado como uma etiqueta. */
export function EpisodeCode({ code, size = 'md', className }: EpisodeCodeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-lg border border-morty/40 bg-morty/10 font-semibold tracking-wide text-morty tabular-nums',
        size === 'md' ? 'h-8 px-2.5 text-sm' : 'h-11 px-4 text-xl',
        className,
      )}
    >
      <span className="sr-only">Código </span>
      {code}
    </span>
  )
}
