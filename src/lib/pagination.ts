/**
 * Extrai o número da página de uma URL devolvida em info.next / info.prev.
 * Exemplo: "https://rickandmortyapi.com/api/character?page=3&name=rick" -> 3
 */
export function getPageFromUrl(url: string | null): number | null {
  if (!url) return null
  try {
    return parsePositiveInt(new URL(url).searchParams.get('page'))
  } catch {
    return null
  }
}

/** Converte um texto em inteiro positivo; devolve null quando inválido. */
export function parsePositiveInt(value: string | null | undefined): number | null {
  if (!value || !/^\d+$/.test(value)) return null
  const number = Number(value)
  return Number.isSafeInteger(number) && number > 0 ? number : null
}

/** Lê o id numérico no final de uma URL da API, como ".../episode/28". */
export function getIdFromUrl(url: string): number | null {
  return parsePositiveInt(url.split('/').filter(Boolean).pop())
}

export function getIdsFromUrls(urls: string[]): number[] {
  return urls.map(getIdFromUrl).filter((id): id is number => id !== null)
}
