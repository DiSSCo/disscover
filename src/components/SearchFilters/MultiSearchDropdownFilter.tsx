/* Import dependencies */
import { useState, useMemo } from 'react';

/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';
import { SearchInputBar } from './SearchInputBar';

/* Import hooks */
import { useDigitalSpecimenAggregations } from 'hooks/useDigitalSpecimen';
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Import styling */
import './MultiSearchDropdownFilter.scss';

type MultiSearchDropdownFilterProps = {
    filter: { key: FilterKey; title: string };
};

export const MultiSearchDropdownFilter = ({ filter }: MultiSearchDropdownFilterProps) => {
    /* Hooks */
    const { searchFilters, toggleMultiFilter, clearAllFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key });

    /* Base variables */
    const [searchValue, setSearchValue] = useState('');
    const selectedValues = searchFilters[filter.key] ?? [];
    const selectedCount = selectedValues.length;
    const currentAggregations = aggregations?.data?.attributes?.[filter.key] as
        | Record<string, number>
        | undefined;

    /**
     * Method that sorts and filters the current filter options with their aggregations
     * A checked array and an unchecked array are created, and places the checked array
     * items at the top of the list
     * @returns A new array with checked items first and unchecked items second
     */
    const sortedAndFilteredOptions = useMemo(() => {
        if (!currentAggregations) return [];
    
        const checked = selectedValues
            .filter((value) => value in currentAggregations)
            .map((value) => [value, currentAggregations[value]] as [string, number]);
    
        const unchecked = Object.entries(currentAggregations).filter(
            ([value]) => !selectedValues.includes(value)
        );
    
        return [...checked, ...unchecked];
    }, [currentAggregations, selectedValues]);

    return (
        <Popover.Root>
            <Popover.Trigger>
                <Button variant={selectedCount === 0 ? 'outline' : 'solid'}>
                    {filter.title}
                    {selectedCount > 0 && ` (${selectedCount})`}
                    <ChevronDownIcon />
                </Button>
            </Popover.Trigger>

            {selectedCount > 0 && (
                <Button onClick={clearAllFilters} variant="soft">
                    <Cross1Icon />
                </Button>
            )}

            <Popover.Content>
                <div className="dropdown-header">
                    <p className="dropdown-title">{filter.title}</p>
                    {selectedCount > 0 && (
                        <Button variant="ghost" onClick={clearAllFilters}>
                            Clear
                        </Button>
                    )}
                </div>

                <SearchInputBar value={searchValue} setInputValue={setSearchValue} />

                <div className="dropdown-content">
                    {sortedAndFilteredOptions.map(([value, count]) => {
                        const inputId = `${filter.key}-${value}`;

                        return (
                            <div className="dropdown-item" key={value}>
                                <input
                                    type="checkbox"
                                    id={inputId}
                                    checked={selectedValues.includes(value)}
                                    onChange={() => toggleMultiFilter(filter.key, value)}
                                />
                                <label htmlFor={inputId} className="dropdown-filter-label">
                                    <span className="dropdown-filter-key">{value}</span>
                                    <span className="dropdown-filter-value">{count}</span>
                                </label>
                            </div>
                        );
                    })}
                </div>
            </Popover.Content>
        </Popover.Root>
    );
};