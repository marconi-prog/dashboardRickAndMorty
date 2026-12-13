export interface EpisodeCode {
  season: number
  number: number
}

const EPISODE_CODE = /^S(\d+)E(\d+)$/i

/** Extrai temporada e número do código da API: "S03E07" -> { season: 3, number: 7 }. */
export function parseEpisodeCode(code: string): EpisodeCode | null {
  const match = EPISODE_CODE.exec(code.trim())
  if (!match) return null
  return { season: Number(match[1]), number: Number(match[2]) }
}

/** Formata o texto digitado para o padrão da API: " s02e0 " -> "S02E0". */
export function normalizeEpisodeCodeQuery(value: string): string {
  return value.replace(/\s+/g, '').toUpperCase()
}

/**
 * Aceita códigos completos ou parciais, já que a API compara por trecho:
 * "S02" (temporada inteira), "S03E07" (episódio exato), "E01" (primeiro de cada temporada).
 */
export function isValidEpisodeCodeQuery(value: string): boolean {
  return value === '' || /^S?\d{0,2}(E\d{0,2})?$/.test(normalizeEpisodeCodeQuery(value))
}

const MONTHS: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
}

/**
 * Converte a data da API ("December 2, 2013") sem depender do parser de datas
 * do navegador, que não é padronizado para esse formato.
 */
export function parseAirDate(value: string): Date | null {
  const match = /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/.exec(value.trim())
  if (!match) return null
  const month = MONTHS[match[1].toLowerCase()]
  if (month === undefined) return null
  return new Date(Date.UTC(Number(match[3]), month, Number(match[2])))
}

const longDate = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const shortDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatAirDate(value: string, style: 'long' | 'short' = 'long'): string {
  const date = parseAirDate(value)
  if (!date) return value
  return (style === 'long' ? longDate : shortDate).format(date).replace(/\./g, '')
}

/** Data ISO usada no atributo dateTime de <time>. */
export function airDateToIso(value: string): string | undefined {
  return parseAirDate(value)?.toISOString().slice(0, 10)
}
