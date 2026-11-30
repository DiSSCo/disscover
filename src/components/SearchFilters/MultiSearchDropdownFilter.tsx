/* Import dependencies */
import { useState, useMemo, useEffect } from 'react';

/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';
import { SearchInputBar } from './SearchInputBar';

/* Import styling */
import './MultiSearchDropdownFilter.scss';

/* Import hooks */
import { useDigitalSpecimenAggregations } from 'hooks/useDigitalSpecimen';
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Props */
type MultiSearchDropdownFilterProps = {
    filter: { key: FilterKey; title: string };
};

export const MultiSearchDropdownFilter = ({ filter }: MultiSearchDropdownFilterProps) => {
    /* Base variables */
    const [searchValue, setSearchValue] = useState<string>('');
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const numberOfSelectedValues = Object.entries(selectedValues).length;

    /* Hooks */
    const { searchFilters, toggleMultiFilter, clearAllFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key });
    
    /* Set current aggregations */
    const currentAggregations: Record<string, number> | undefined =
        aggregations?.data?.attributes?.[filter.key];

    /* When filter is selected, handleCheckboxChange is called to set the selected values, even when the key already contains a value, and add them to the searchParams*/
    const handleCheckboxChange = (value: string) => {
        setSelectedValues((prev) =>
            prev.includes(value)
                ? prev.filter((item) => item !== value)
                : [value, ...prev]
        );
        toggleMultiFilter(filter.key, value );
    };

    /* Use effect in place that takes a look at the searchParams and applies the searchFilters from the searchParams to the ui components */
    useEffect(() => {
        if (Object.entries(searchFilters).length > 0) {
            searchFilters[filter.key].forEach((value) => {
                if (!selectedValues.includes(value)) {
                    setSelectedValues((prev) =>
                        prev.includes(value)
                            ? prev.filter((item) => item !== value)
                            : [value, ...prev]
                    );
                }
            })
        }
    }, [searchFilters]);

    /* Sort items so that the checked items will be added to the top of the list */
    const sortedAndFilteredOptions = useMemo(() => {
        if (!currentAggregations) return [];

        return Object.entries(currentAggregations)
            /* Sort so checked item appears first */
            .sort(([valueA], [valueB]) => {
                const isAChecked = selectedValues.includes(valueA);
                const isBChecked = selectedValues.includes(valueB);

                if (isAChecked !== isBChecked) {
                    return isAChecked ? -1 : 1;
                }

                /* Keep most recently checked item at the top */
                if (isAChecked && isBChecked) {
                    return selectedValues.indexOf(valueA) - selectedValues.indexOf(valueB);
                }

                return 0;
            });
    }, [currentAggregations, selectedValues]);

    /* Clear all selected values from local state & from the searchParams */
    const clearAllSelectedValues = () => {
        setSelectedValues([]);
        clearAllFilters();
    }

    return (
        <Popover.Root>
            <Popover.Trigger>
                    <Button variant={ numberOfSelectedValues === 0 ? "outline" : "solid"}>
                        {filter.title} { numberOfSelectedValues > 0 ? '(' + numberOfSelectedValues + ')' : ''}
                        <ChevronDownIcon />
                    </Button>
            </Popover.Trigger>
                {numberOfSelectedValues > 0 &&
                    <Button onClick={clearAllSelectedValues} variant="soft">
                        <Cross1Icon></Cross1Icon>
                    </Button>
                }
            <Popover.Content width="360px">
                <div className="dropdown-header">
                    <p className="dropdown-title">{filter.title}</p>
                    {selectedValues.length != 0 && <Button variant="ghost" onClick={clearAllSelectedValues}>Clear</Button>}
                </div>
                <SearchInputBar
                    value={searchValue}
                    setInputValue={setSearchValue}
                />
                <div className="dropdown-content">
                    {sortedAndFilteredOptions.map(([value, aggregation]) => {
                        const isChecked = selectedValues.includes(value);

                        return (
                            <div className="dropdown-item" key={value}>
                                <input
                                    type="checkbox"
                                    id={`${filter.key}-${value}`}
                                    checked={isChecked}
                                    onChange={() => handleCheckboxChange(value)}
                                />
                                <label
                                    htmlFor={`${filter.key}-${value}`}
                                    className="dropdown-filter-label"
                                >
                                    <span className="dropdown-filter-key">{value}</span>
                                    <span className="dropdown-filter-value">{aggregation}</span>
                                </label>
                            </div>
                        );
                    })}
                </div>
            </Popover.Content>
        </Popover.Root>
    );
};
