/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';

/* Import hooks */
import {
    useDigitalSpecimenAggregations,
} from 'hooks/useDigitalSpecimen';
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Import styling */
import './MultiSearchDropdownFilter.scss';

/* Props */
type BooleanSearchFilterProps = {
    filter: { key: FilterKey; title: string };
};

export const BooleanSearchFilter = ({ filter }: BooleanSearchFilterProps) => {
    /* Hooks */
    const { searchFilters, searchString, toggleMultiFilter, removeFilter, clearAllFilters } = useSearchFilters();
    const { data: aggregations } = useDigitalSpecimenAggregations({ activeFilter: filter.key, searchString });

    const selectedValues = searchFilters[filter.key] ?? []; /* Contains the selectedValues at any point */
    const selectedCount = selectedValues.length;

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

                    {selectedCount > 0 && (
                        <Button variant="ghost" onClick={clearAllFilters}>
                            Clear
                        </Button>
                    )}
                    </div>
                </div>

                <div className="dropdown-content">
                    {Object.entries(aggregations?.data?.attributes[filter.key]).map(({ value, count }) => {
                        console.log(value, count);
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
