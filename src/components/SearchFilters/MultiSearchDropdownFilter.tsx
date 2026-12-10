/* Import dependencies */
import { useState, useMemo, useRef } from 'react';

/* Import components */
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
import { SearchFilterWrapper } from './SearchFilterWrapper';

/* Props */
type MultiSearchDropdownFilterProps = {
    filter: { key: FilterKey; title: string };
    simpleFilter: boolean | undefined
};

export const MultiSearchDropdownFilter = ({ filter, simpleFilter }: MultiSearchDropdownFilterProps) => {
    /* Base variables */
    const [searchValue, setSearchValue] = useState('');
    
    /* Hooks */
    const { searchFilters, searchString, toggleMultiFilter, addMultiFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key, searchString });
    const { data: searchTermAggregations } = useDigitalSpecimenSearchTermAggregations({
        searchFilterName: filter.key,
        value: searchValue,
    });

    const selectedValues = searchFilters[filter.key] ?? []; /* Contains the selectedValues at any point */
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

    /* Check if the select all functionality should be active */
    const canSelectAll = !simpleFilter && Boolean(searchValue.trim()) && Object.keys(currentOptions ?? {}).length > 0;

    return (
        <SearchFilterWrapper
            title={filter.title}
            filterKey={filter.key}
            onSelectAll={canSelectAll ? () => addMultiFilters(filter.key, Object.keys(currentOptions ?? {})) : undefined}
        >
            <>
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
            </>
            
        </SearchFilterWrapper>
    );
};
