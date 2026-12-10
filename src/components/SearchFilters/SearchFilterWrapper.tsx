/* Import dependencies */
import { ReactNode } from 'react';

/* Import components */
import { ChevronDownIcon, Cross1Icon } from '@radix-ui/react-icons';
import { Button, Popover } from '@radix-ui/themes';

/* Import hooks */
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Import styling */
import './MultiSearchDropdownFilter.scss';

type SearchFilterWrapperProps = {
    title: string;
    filterKey?: FilterKey;
    selectedCount?: number;
    onSelectAll?: () => void;
    onRemove?: () => void;
    children: ReactNode;
};

export const SearchFilterWrapper = ({
    title,
    filterKey,
    selectedCount: countOverride,
    onSelectAll,
    onRemove,
    children,
}: SearchFilterWrapperProps) => {
    /* Hooks */
    const { searchFilters, removeFilter, clearAllFilters } = useSearchFilters();

    /* Base variables */
    const selectedCount = countOverride ?? (filterKey ? (searchFilters[filterKey]?.length ?? 0) : 0);
    const handleRemove = onRemove ?? (filterKey ? () => removeFilter(filterKey) : undefined);

    return (
        <Popover.Root>
            <Popover.Trigger>
                <Button variant={selectedCount === 0 ? 'outline' : 'solid'} className="search-filter-btn">
                    {title}
                    {selectedCount > 0 && ` (${selectedCount})`}
                    <ChevronDownIcon />
                </Button>
            </Popover.Trigger>

            {selectedCount > 0 && handleRemove && (
                <Button onClick={handleRemove} variant="soft">
                    <Cross1Icon />
                </Button>
            )}

            <Popover.Content>
                <div className="dropdown-header">
                    <p className="dropdown-title">{title}</p>
                    <div className="dropdown-option-buttons">
                        {onSelectAll && (
                            <Button variant="ghost" onClick={onSelectAll}>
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

                {children}
            </Popover.Content>
        </Popover.Root>
    );
};