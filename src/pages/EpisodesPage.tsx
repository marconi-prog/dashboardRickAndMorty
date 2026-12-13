import { useCallback, useMemo } from 'react'
import { useLocation } from 'react-router'
import { EpisodeFilters } from '@/components/episodes/EpisodeFilters'
import { EpisodeList, EpisodeListSkeleton } from '@/components/episodes/EpisodeList'
import { PageHeader } from '@/components/layout/PageHeader'
import { EmptyResults } from '@/components/ui/EmptyResults'
import { ListContent } from '@/components/ui/ListContent'
import { Pagination } from '@/components/ui/Pagination'
import { ResultsSummary } from '@/components/ui/ResultsSummary'
import type { BackState } from '@/hooks/useBackTarget'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useEpisodeFilters, useEpisodes } from '@/hooks/useEpisodes'
import { useSearchInput } from '@/hooks/useSearchInput'
import { isValidEpisodeCodeQuery, normalizeEpisodeCodeQuery } from '@/lib/episode'
import { pluralize } from '@/lib/labels'

export function EpisodesPage() {
  useDocumentTitle('Episódios')
  const { pathname, search } = useLocation()
  const { filters, page, hasActiveFilters, setValue, setPage, reset } = useEpisodeFilters()

  const commitName = useCallback((value: string) => setValue('name', value), [setValue])
  const [nameInput, setNameInput] = useSearchInput(filters.name, commitName)

  // Códigos inválidos ficam só no campo (com a mensagem de ajuda) e não vão para a API.
  const commitCode = useCallback(
    (value: string) => {
      if (isValidEpisodeCodeQuery(value)) setValue('episode', normalizeEpisodeCodeQuery(value))
    },
    [setValue],
  )
  const [codeInput, setCodeInput] = useSearchInput(filters.episode, commitCode)

  const query = useEpisodes(filters, page)
  const backState = useMemo<BackState>(() => ({ from: pathname + search, label: 'Episódios' }), [pathname, search])

  const clearFilters = () => {
    setNameInput('')
    setCodeInput('')
    reset()
  }

  const count = query.data?.info.count ?? 0
  const summary =
    query.isSuccess && count > 0
      ? hasActiveFilters
        ? pluralize(count, 'episódio encontrado', 'episódios encontrados')
        : `${pluralize(count, 'episódio', 'episódios')} exibidos`
      : null

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Episódios"
        description="Todos os episódios exibidos, com código, temporada, número e data de estreia. Busque pelo nome ou pelo código."
      />

      <EpisodeFilters
        nameInput={nameInput}
        onNameChange={setNameInput}
        codeInput={codeInput}
        onCodeChange={(value) => setCodeInput(normalizeEpisodeCodeQuery(value))}
        hasActiveFilters={hasActiveFilters || nameInput !== '' || codeInput !== ''}
        onClear={clearFilters}
      />

      <div className="flex flex-col gap-4">
        <ResultsSummary text={summary} isUpdating={query.isFetching && !query.isPending} />

        <ListContent
          query={query}
          skeleton={<EpisodeListSkeleton />}
          errorTitle="Não foi possível carregar os episódios"
          empty={
            <EmptyResults
              title="Nenhum episódio encontrado"
              searchTerm={filters.name || filters.episode}
              page={page}
              hasActiveFilters={hasActiveFilters}
              onClear={clearFilters}
              onFirstPage={() => setPage(1)}
            />
          }
        >
          {(data) => (
            <div className="flex flex-col gap-6">
              <EpisodeList episodes={data.results} backState={backState} />
              <Pagination info={data.info} page={page} onPageChange={setPage} isFetching={query.isPlaceholderData} />
            </div>
          )}
        </ListContent>
      </div>
    </div>
  )
}
