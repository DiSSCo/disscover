/* Import dependencies */
import { useState, useMemo, useRef } from 'react';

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
    simpleFilter: boolean | undefined
};

export const MultiSearchDropdownFilter = ({ filter, simpleFilter }: MultiSearchDropdownFilterProps) => {
    /* Base variables */
    const [searchValue, setSearchValue] = useState('');
    
    /* Hooks */
    const { searchFilters, searchString, toggleMultiFilter, addMultiFilters, removeFilter, clearAllFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key, searchString });
    const { data: searchTermAggregations } = useDigitalSpecimenSearchTermAggregations({
        searchFilterName: filter.key,
        value: searchValue,
    });

    const selectedValues = searchFilters[filter.key] ?? []; /* Contains the selectedValues at any point */
    const selectedCount = selectedValues.length;
    const aggregationsCache = useRef<Record<string, number>>({}); /* Contains the selected aggregations including numbers */

    /* Pick search results when typing, otherwise fall back to default aggregations */
    const currentOptions = (
        searchValue.trim()
            ? searchTermAggregations?.data?.attributes?.[filter.key]
            : aggregations?.data?.attributes?.[filter.key]
    ) as Record<string, number> | undefined;

    /* Update cache to keep track of previously selected items and to not lose them in new response */
    if (currentOptions) {
        Object.assign(aggregationsCache.current, currentOptions);
    }

    /**
     * Method that sorts and filters the current filter options with their aggregations
     * A checked array and an unchecked array are created, and places the checked array
     * items at the top of the list
     * @returns A new array with checked items first and unchecked items second
     */
    const options = useMemo(() => {
        const entries = Object.entries(currentOptions ?? {});
        const checked = selectedValues.map((value) => ({
            value,
            count: currentOptions?.[value] ?? aggregationsCache.current[value],
        }));
        const unchecked = entries
            .filter(([value]) => !selectedValues.includes(value))
            .map(([value, count]) => ({ value, count }));
    
        return [...checked, ...unchecked];
    }, [currentOptions, selectedValues]);

    /* Select all found filter options at once, i.e. BE would add every filter option starting with BE that is found */
    const selectAllFilterOptions = () => {
        addMultiFilters(filter.key, Object.keys(currentOptions ?? {}));
    };

    return (
        <Popover.Root>
            <Popover.Trigger>
                <Button variant={selectedCount === 0 ? 'outline' : 'solid'} className="search-filter-btn">
                    {filter.title}
                    {selectedCount > 0 && ` (${selectedCount})`}
                    <ChevronDownIcon />
                </Button>
            </Popover.Trigger>

            {selectedCount > 0 && (
                <Button onClick={() => removeFilter(filter.key)} variant="soft">
                    <Cross1Icon />
                </Button>
            )}

            <Popover.Content>
                <div className="dropdown-header">
                    <p className="dropdown-title">{filter.title}</p>
                    <div className="dropdown-option-buttons">
                    {!simpleFilter && searchValue.trim() && Object.keys(currentOptions ?? {}).length > 0 && (
                        <Button variant="ghost" onClick={selectAllFilterOptions}>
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

                { !simpleFilter &&
                    <SearchInputBar value={searchValue} setInputValue={setSearchValue} />
                }

                <div className="dropdown-content">
                    {options.map(({ value, count }) => {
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
                                    {count !== undefined && (
                                        <span className="dropdown-filter-value">{count}</span>
                                    )}
                                </label>
                            </div>
                        );
                    })}
                </div>
            </Popover.Content>
        </Popover.Root>
    );
};
