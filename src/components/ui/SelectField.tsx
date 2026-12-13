import { ChevronDown } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/cn'
import type { Option } from '@/lib/labels'

interface SelectFieldProps {
  label: string
  value: string
  options: Option[]
  onChange: (value: string) => void
  /** Rótulo da opção que remove o filtro. */
  allLabel?: string
  className?: string
}

export function SelectField({ label, value, options, onChange, allLabel = 'Todos', className }: SelectFieldProps) {
  const id = useId()
  const active = value !== ''

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-mist">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            'h-11 w-full cursor-pointer appearance-none rounded-xl border bg-void-deep/70 pr-10 pl-3.5 text-[0.95rem] transition-colors outline-none',
            'focus:border-portal/70 focus:bg-void-deep focus-visible:outline-none',
            active ? 'border-portal/50 text-portal-glow' : 'border-line text-ink hover:border-line-strong',
          )}
        >
          <option value="">{allLabel}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-haze" />
      </div>
    </div>
  )
}
