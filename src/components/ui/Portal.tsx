import { useId, type CSSProperties } from 'react'
import { cn } from '@/lib/cn'

/** Gera um braço de espiral (arquimediana) como caminho SVG, centrado em 100,100. */
function spiralPath(offset: number, turns = 1.6, innerRadius = 6, outerRadius = 82, steps = 90): string {
  const points: string[] = []
  for (let step = 0; step <= steps; step++) {
    const t = step / steps
    const angle = offset + t * turns * Math.PI * 2
    const radius = innerRadius + (outerRadius - innerRadius) * t
    const x = 100 + radius * Math.cos(angle)
    const y = 100 + radius * Math.sin(angle)
    points.push(`${step === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return points.join(' ')
}

const THIRD = (Math.PI * 2) / 3
const DARK_ARMS = [0, THIRD, THIRD * 2].map((offset) => spiralPath(offset))
const LIGHT_ARMS = [0, THIRD, THIRD * 2].map((offset) => spiralPath(offset + THIRD / 2, 1.5, 10, 76))

interface PortalProps {
  className?: string
  /** Duração de uma volta completa, em segundos. */
  speed?: number
}

/** Portal verde animado: o elemento visual que identifica a aplicação. */
export function Portal({ className, speed = 24 }: PortalProps) {
  // Ids únicos por instância, já que filtros e gradientes SVG são referenciados por id.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const style = { '--portal-speed': `${speed}s` } as CSSProperties

  return (
    <div className={cn('portal', className)} style={style} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="portal-svg">
        <defs>
          <radialGradient id={`${uid}-body`}>
            <stop offset="0" stopColor="#f7ffe3" />
            <stop offset="0.25" stopColor="#d6fa8c" />
            <stop offset="0.6" stopColor="#97ce4c" />
            <stop offset="0.86" stopColor="#4f8f23" />
            <stop offset="1" stopColor="#2f6213" />
          </radialGradient>
          <filter id={`${uid}-warp`} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="2" seed="5" />
            <feDisplacementMap in="SourceGraphic" scale="15" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="0.8" />
          </filter>
        </defs>
        <g filter={`url(#${uid}-warp)`}>
          <circle cx="100" cy="100" r="84" fill={`url(#${uid}-body)`} />
          {DARK_ARMS.map((d) => (
            <path key={d} d={d} fill="none" stroke="#356b15" strokeWidth="9" strokeLinecap="round" opacity="0.5" />
          ))}
          {LIGHT_ARMS.map((d) => (
            <path key={d} d={d} fill="none" stroke="#efffc9" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          ))}
          <circle cx="100" cy="100" r="84" fill="none" stroke="#c8f56a" strokeWidth="4" opacity="0.85" />
        </g>
      </svg>
      <span className="portal-core" />
    </div>
  )
}
