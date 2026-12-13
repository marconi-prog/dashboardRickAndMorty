import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import { Brand } from './Brand'
import { NAV_ITEMS } from './navigation'

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-void-deep/85 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 pt-3 pb-3 sm:px-6">
        <Brand compact />
        <nav aria-label="Principal">
          <ul className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-panel/70 p-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors',
                      isActive ? 'bg-panel-raised text-ink shadow-[inset_0_-2px_0_var(--color-portal)]' : 'text-mist hover:text-ink',
                    )
                  }
                >
                  <Icon className="size-4" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
