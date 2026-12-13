import { FilterPanel } from '@/components/ui/FilterPanel'
import { SearchField } from '@/components/ui/SearchField'
import { SelectField } from '@/components/ui/SelectField'
import { GENDER_OPTIONS, SPECIES_OPTIONS, STATUS_OPTIONS } from '@/lib/labels'
import type { CharacterFilters as Filters } from '@/types/api'

type SelectKey = 'status' | 'species' | 'gender'

interface CharacterFiltersProps {
  filters: Filters
  nameInput: string
  onNameChange: (value: string) => void
  onFilterChange: (key: SelectKey, value: string) => void
  hasActiveFilters: boolean
  onClear: () => void
}

export function CharacterFilters({
  filters,
  nameInput,
  onNameChange,
  onFilterChange,
  hasActiveFilters,
  onClear,
}: CharacterFiltersProps) {
  const note =
    filters.species === 'Human'
      ? 'A API compara a espécie por trecho do texto, então “Humano” também traz humanoides.'
      : undefined

  return (
    <FilterPanel hasActiveFilters={hasActiveFilters} onClear={onClear} note={note}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <SearchField
          className="col-span-2 sm:col-span-3 lg:col-span-1"
          label="Nome"
          value={nameInput}
          onChange={onNameChange}
          placeholder="Ex.: Rick, Birdperson"
          maxLength={60}
        />
        <SelectField
          label="Status"
          value={filters.status}
          options={STATUS_OPTIONS}
          onChange={(value) => onFilterChange('status', value)}
        />
        <SelectField
          label="Gênero"
          value={filters.gender}
          options={GENDER_OPTIONS}
          onChange={(value) => onFilterChange('gender', value)}
        />
        <SelectField
          className="col-span-2 sm:col-span-1"
          label="Espécie"
          value={filters.species}
          options={SPECIES_OPTIONS}
          allLabel="Todas"
          onChange={(value) => onFilterChange('species', value)}
        />
      </div>
    </FilterPanel>
  )
}
