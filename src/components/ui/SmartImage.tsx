import { ImageOff } from 'lucide-react'
import { useEffect, useState, type ImgHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** Novas tentativas para imagens recusadas pela API (limite de requisições). */
const MAX_IMAGE_RETRIES = 2
const RETRY_DELAY_MS = 2500

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'onLoad' | 'onError'> {
  src: string
  alt: string
  wrapperClassName?: string
}

interface ImageState {
  src: string
  status: 'loading' | 'loaded' | 'retrying' | 'failed'
  attempt: number
}

/** Imagem com placeholder animado enquanto carrega e alternativa em caso de falha. */
export function SmartImage({ src, alt, className, wrapperClassName, ...props }: SmartImageProps) {
  const [state, setState] = useState<ImageState>({ src, status: 'loading', attempt: 0 })

  // Novo src (outra tela de detalhe, por exemplo): recomeça do zero.
  if (state.src !== src) setState({ src, status: 'loading', attempt: 0 })

  useEffect(() => {
    if (state.status !== 'retrying') return
    const timer = window.setTimeout(
      () => setState((current) => ({ ...current, status: 'loading', attempt: current.attempt + 1 })),
      RETRY_DELAY_MS * (state.attempt + 1),
    )
    return () => window.clearTimeout(timer)
  }, [state.status, state.attempt])

  const handleError = () =>
    setState((current) => ({
      ...current,
      status: current.attempt < MAX_IMAGE_RETRIES ? 'retrying' : 'failed',
    }))

  const loaded = state.status === 'loaded'
  const failed = state.status === 'failed'
  const currentSrc = state.attempt === 0 ? src : `${src}?tentativa=${state.attempt}`

  return (
    <div className={cn('relative overflow-hidden bg-panel-raised', wrapperClassName)}>
      {!loaded && !failed && <div className="shimmer absolute inset-0" aria-hidden="true" />}
      {failed ? (
        <div className="absolute inset-0 grid place-items-center text-haze" role="img" aria-label={alt}>
          <ImageOff className="size-8" strokeWidth={1.5} />
        </div>
      ) : (
        state.status !== 'retrying' && (
          <img
            src={currentSrc}
            alt={alt}
            decoding="async"
            onLoad={() => setState((current) => ({ ...current, status: 'loaded' }))}
            onError={handleError}
            className={cn(
              'h-full w-full object-cover transition-opacity duration-500',
              loaded ? 'opacity-100' : 'opacity-0',
              className,
            )}
            {...props}
          />
        )
      )}
    </div>
  )
}
