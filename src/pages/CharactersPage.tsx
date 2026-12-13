import { useCallback, useMemo } from 'react'
import { useLocation } from 'react-router'
import { CharacterFilters } from '@/components/characters/CharacterFilters'
import { CharacterGrid, CharacterGridSkeleton } from '@/components/characters/CharacterGrid'
import { PageHeader } from '@/components/layout/PageHeader'
import { EmptyResults } from '@/components/ui/EmptyResults'
import { ListContent } from '@/components/ui/ListContent'
import { Pagination } from '@/components/ui/Pagination'
import { ResultsSummary } from '@/components/ui/ResultsSummary'
import type { BackState } from '@/hooks/useBackTarget'
import { useCharacterFilters, useCharacters } from '@/hooks/useCharacters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useSearchInput } from '@/hooks/useSearchInput'
import { pluralize } from '@/lib/labels'

export function CharactersPage() {
  useDocumentTitle('Personagens')
  const { pathname, search } = useLocation()
  const { filters, page, hasActiveFilters, setValue, setPage, reset } = useCharacterFilters()

  const commitName = useCallback((value: string) => setValue('name', value), [setValue])
  const [nameInput, setNameInput] = useSearchInput(filters.name, commitName)

  const query = useCharacters(filters, page)
  const backState = useMemo<BackState>(() => ({ from: pathname + search, label: 'Personagens' }), [pathname, search])

  const clearFilters = () => {
    setNameInput('')
    reset()
  }

  const count = query.data?.info.count ?? 0
  const summary =
    query.isSuccess && count > 0
      ? hasActiveFilters
        ? pluralize(count, 'personagem encontrado', 'personagens encontrados')
        : `${pluralize(count, 'personagem', 'personagens')} no catálogo`
      : null

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Personagens"
        description="Pesquise pelo nome e refine por status, espécie e gênero. Abra um personagem para ver os episódios em que ele aparece."
      />

      <CharacterFilters
        filters={filters}
        nameInput={nameInput}
        onNameChange={setNameInput}
        onFilterChange={setValue}
        hasActiveFilters={hasActiveFilters || nameInput !== ''}
        onClear={clearFilters}
      />

      <div className="flex flex-col gap-4">
        <ResultsSummary text={summary} isUpdating={query.isFetching && !query.isPending} />

        <ListContent
          query={query}
          skeleton={<CharacterGridSkeleton />}
          errorTitle="Não foi possível carregar os personagens"
          empty={
            <EmptyResults
              title="Nenhum personagem encontrado"
              searchTerm={filters.name}
              page={page}
              hasActiveFilters={hasActiveFilters}
              onClear={clearFilters}
              onFirstPage={() => setPage(1)}
            />
          }
        >
          {(data) => (
            <div className="flex flex-col gap-6">
              <CharacterGrid characters={data.results} backState={backState} />
              <Pagination info={data.info} page={page} onPageChange={setPage} isFetching={query.isPlaceholderData} />
            </div>
          )}
        </ListContent>
      </div>
    </div>
  )
}
