/* Import dependencies */
import { useState, useMemo } from 'react';

/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';
import { SearchInputBar } from './SearchInputBar';

/* Import hooks */
import {
    useDigitalSpecimenAggregations,
    useDigitalSpecimenSearchTermAggregations,
} from 'hooks/useDigitalSpecimen';
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Import styling */
import './MultiSearchDropdownFilter.scss';

/* Props */
type MultiSearchDropdownFilterProps = {
    filter: { key: FilterKey; title: string };
};

export const MultiSearchDropdownFilter = ({ filter }: MultiSearchDropdownFilterProps) => {
    /* Base variables */
    const [searchValue, setSearchValue] = useState('');
    
    /* Hooks */
    const { searchFilters, toggleMultiFilter, addMultiFilters, clearAllFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key });
    const { data: searchTermAggregations } = useDigitalSpecimenSearchTermAggregations({
        searchFilterName: filter.key,
        value: searchValue,
    });

    const selectedValues = searchFilters[filter.key] ?? [];
    const selectedCount = selectedValues.length;

    /* Pick search results when typing, otherwise fall back to default aggregations */
    const activeAggregations = (
        searchValue.trim()
            ? searchTermAggregations?.data?.attributes?.[filter.key]
            : aggregations?.data?.attributes?.[filter.key]
    ) as Record<string, number> || {};

    /**
     * Method that sorts and filters the current filter options with their aggregations
     * A checked array and an unchecked array are created, and places the checked array
     * items at the top of the list
     * @returns A new array with checked items first and unchecked items second
     */
    const sortedAndFilteredOptions = useMemo(() => {
        if (!activeAggregations) return [];
    
        const checked = selectedValues
            .filter((value) => value in activeAggregations)
            .map((value) => [value, activeAggregations[value]] as [string, number]);
    
        const unchecked = Object.entries(activeAggregations).filter(
            ([value]) => !selectedValues.includes(value)
        );
    
        return [...checked, ...unchecked];
    }, [activeAggregations, selectedValues]);

    /* Select all found filter options at once, i.e. BE would add every filter option starting with BE that is found */
    const selectAllFilterOptions = () => {
        addMultiFilters(filter.key, Object.keys(activeAggregations));
    };

    return (
        <Popover.Root onOpenChange={() => setSearchValue('')}>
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
                    <div className="dropdown-option-buttons">
                    { searchValue && (Object.entries(activeAggregations).length > 0) && (
                        <Button variant="ghost" onClick={selectAllFilterOptions} className="select-all-button">
                            Select all
                        </Button>
                    )}
                    {selectedCount > 0 && (
                        <Button variant="ghost" onClick={clearAllFilters}>
                            Clear
                        </Button>
                    )}
                    </div>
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
