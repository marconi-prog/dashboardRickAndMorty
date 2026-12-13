import { ExternalLink } from 'lucide-react'
import { NavLink } from 'react-router'
import { useNavCounts } from '@/hooks/useNavCounts'
import { cn } from '@/lib/cn'
import { Brand } from './Brand'
import { NAV_ITEMS } from './navigation'

export function Sidebar() {
  const counts = useNavCounts()

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-line bg-void-deep/80 px-5 py-7 backdrop-blur-xl lg:flex">
      <Brand />

      <nav aria-label="Principal" className="mt-12">
        <ul className="flex flex-col gap-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon, countKey }) => {
            const count = counts[countKey]
            return (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'group relative flex items-center gap-3 rounded-xl px-3.5 py-3 font-medium transition-colors',
                      isActive ? 'bg-panel-raised text-ink' : 'text-mist hover:bg-panel hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={cn(
                          'absolute top-2.5 bottom-2.5 left-0 w-1 rounded-full bg-portal transition-opacity',
                          isActive ? 'opacity-100' : 'opacity-0',
                        )}
                        aria-hidden="true"
                      />
                      <Icon className={cn('size-5', isActive ? 'text-portal' : 'text-haze group-hover:text-mist')} />
                      <span className="flex-1">{label}</span>
                      {count !== undefined && (
                        <span className="rounded-md bg-void/70 px-2 py-0.5 text-xs text-mist tabular-nums">
                          {count.toLocaleString('pt-BR')}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-auto rounded-2xl border border-line bg-panel/60 p-4 text-sm">
        <p className="text-mist">Dados consultados em tempo real na</p>
        <a
          href="https://rickandmortyapi.com/documentation"
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex items-center gap-1.5 font-semibold text-rick hover:underline"
        >
          Rick and Morty API
          <ExternalLink className="size-3.5" />
        </a>
      </div>
    </aside>
  )
}
