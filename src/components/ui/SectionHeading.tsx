import type { ReactNode } from 'react'

export function SectionHeading({ title, count }: { title: string; count?: ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-line pb-3">
      <h2 className="text-2xl font-semibold tracking-tight text-ink [font-stretch:88%]">{title}</h2>
      {count !== undefined && <span className="text-sm text-mist tabular-nums">{count}</span>}
    </div>
  )
}
