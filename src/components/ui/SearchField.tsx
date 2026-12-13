import type { LucideIcon } from 'lucide-react'
import { Search, X } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

interface SearchFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  icon?: LucideIcon
  hint?: string
  error?: string
  maxLength?: number
  className?: string
}

export function SearchField({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon = Search,
  hint,
  error,
  maxLength,
  className,
}: SearchFieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error ?? hint

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-mist">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-[1.1rem] -translate-y-1/2 text-haze" />
        <input
          id={id}
          type="search"
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            'h-11 w-full rounded-xl border bg-void-deep/70 pr-10 pl-10 text-[0.95rem] text-ink transition-colors outline-none',
            'focus:border-portal/70 focus:bg-void-deep focus-visible:outline-none',
            error ? 'border-flesh/70' : 'border-line hover:border-line-strong',
          )}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-haze transition-colors hover:bg-panel-raised hover:text-ink"
            aria-label={`Limpar ${label.toLowerCase()}`}
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      {message && (
        <p id={messageId} className={cn('text-xs', error ? 'text-flesh' : 'text-haze')}>
          {message}
        </p>
      )}
    </div>
  )
}
