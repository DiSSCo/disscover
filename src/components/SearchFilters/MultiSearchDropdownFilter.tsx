/* Import dependencies */
import { useState, useMemo } from 'react';

/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';
import { SearchInputBar } from './SearchInputBar';

/* Import styling */
import './MultiSearchDropdownFilter.scss';

/* Import hooks */
import {
    useDigitalSpecimenAggregations,
    useDigitalSpecimenSearchTermAggregations,
} from 'hooks/useDigitalSpecimen';
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Props */
type MultiSearchDropdownFilterProps = {
    filter: { key: FilterKey; title: string };
};

export const MultiSearchDropdownFilter = ({ filter }: MultiSearchDropdownFilterProps) => {
    /* Base variables */
    const [searchValue, setSearchValue] = useState('');
    
    /* Hooks */
    const { searchFilters, toggleMultiFilter, clearAllFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key });
    const { data: searchTermAggregations } = useDigitalSpecimenSearchTermAggregations({
        searchFilterName: filter.key,
        value: searchValue,
    });

    const selectedValues = searchFilters[filter.key] ?? [];
    const selectedCount = selectedValues.length;

    // Pick search results when typing, otherwise fall back to default aggregations
    const activeAggregations = (
        searchValue.trim()
            ? searchTermAggregations?.data?.attributes?.[filter.key]
            : aggregations?.data?.attributes?.[filter.key]
    ) as Record<string, number> | undefined;

    const sortedAndFilteredOptions = useMemo(() => {
        if (!activeAggregations) return [];

        const getRank = (val: string) => {
            const index = selectedValues.indexOf(val);
            return index === -1 ? Infinity : index;
        };

        return Object.entries(activeAggregations).sort(([a], [b]) => getRank(a) - getRank(b));
    }, [activeAggregations, selectedValues]);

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

            <Popover.Content width="360px">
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