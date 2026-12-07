/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';

/* Import hooks */
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Import styling */
import './BooleanSearchFilter.scss';

/* Props */
type BooleanSearchFilterProps = {
    filter: { key: FilterKey; title: string };
    options?: { option: string, description: string, value: string}[]
};

export const BooleanSearchFilter = ({ filter, options }: BooleanSearchFilterProps) => {
    /* Hooks */
    const { searchFilters, setSingleFilter, removeFilter, clearAllFilters } = useSearchFilters();

    /* Base variables */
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
                    {options?.map((option) => {
                        const inputId = `${filter.key}-${option.value}`;

                        return (
                            <div className={"boolean-item" + ' ' + (selectedValues.includes(option.value) ? 'active' : '')} key={inputId}>
                                <input
                                    type="radio"
                                    name={filter.key}
                                    id={inputId}
                                    checked={selectedValues.includes(option.value)}
                                    onChange={() => setSingleFilter(filter.key, option.value)}
                                    className="boolean-checkbox"
                                    value={option.value}
                                />
                                <label htmlFor={inputId} className="boolean-filter-label">
                                    <span className="boolean-title">{option.option}</span>
                                    <span className="boolean-description">{option.description}</span>
                                </label>
                            </div>
                        );
                    })}
                </div>
            </Popover.Content>
        </Popover.Root>
    );
};
