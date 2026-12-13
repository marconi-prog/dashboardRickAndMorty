import { Hash } from 'lucide-react'
import { FilterPanel } from '@/components/ui/FilterPanel'
import { SearchField } from '@/components/ui/SearchField'
import { isValidEpisodeCodeQuery } from '@/lib/episode'

interface EpisodeFiltersProps {
  nameInput: string
  onNameChange: (value: string) => void
  codeInput: string
  onCodeChange: (value: string) => void
  hasActiveFilters: boolean
  onClear: () => void
}

export function EpisodeFilters({
  nameInput,
  onNameChange,
  codeInput,
  onCodeChange,
  hasActiveFilters,
  onClear,
}: EpisodeFiltersProps) {
  const codeIsValid = isValidEpisodeCodeQuery(codeInput)

  return (
    <FilterPanel hasActiveFilters={hasActiveFilters} onClear={onClear}>
      <div className="grid items-start gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-4">
        <SearchField
          label="Nome do episódio"
          value={nameInput}
          onChange={onNameChange}
          placeholder="Ex.: Pickle Rick"
          maxLength={60}
        />
        <SearchField
          label="Código"
          icon={Hash}
          value={codeInput}
          onChange={onCodeChange}
          placeholder="Ex.: S02 ou S03E07"
          maxLength={6}
          hint="S02 traz a temporada 2 inteira; E01, o primeiro de cada temporada."
          error={codeIsValid ? undefined : 'Use o formato S01E01. Também valem trechos como S02 ou E01.'}
        />
      </div>
    </FilterPanel>
  )
}
