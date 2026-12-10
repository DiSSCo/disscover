/* Import components */
import { SearchFilterWrapper } from './SearchFilterWrapper';
import { Fragment } from 'react';

/* Import hooks */
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { DataIssueOptions } from 'types/searchFilterTypes';

/* Data Issues filter does not come from aggregations, but are pre-defined lists */
const DATA_ISSUE_OPTIONS: DataIssueOptions[] = [
    {
        category: 'Identification',
        options: [
            { key: 'hasKingdom', title: 'No kingdom data' },
            { key: 'hasPhylum', title: 'No phylum data' },
            { key: 'hasClass', title: 'No class data' },
            { key: 'hasOrder', title: 'No order data' },
            { key: 'hasFamily', title: 'No family data' },
            { key: 'hasGenus', title: 'No genus data' },
        ],
    },
    {
        category: 'Location',
        options: [
            { key: 'hasCountry', title: 'No country data' },
            { key: 'hasLongitude', title: 'No longitude data' },
            { key: 'hasLatitude', title: 'No latitude data' },
            { key: 'hasLocality', title: 'No locality data' },
        ],
    },
];

/* Flat mapping the data issue options to get access to all the keys for a check */
const ALL_ISSUE_KEYS = DATA_ISSUE_OPTIONS.flatMap((group) =>
    group.options.map((option) => option.key)
);

export const DataIssueSearchFilter = () => {
    /* Hooks */
    const { searchFilters, toggleMultiFilter, removeFilter } = useSearchFilters();

    /* The active search filter keys in the searchFilters list */
    const activeKeys = ALL_ISSUE_KEYS.filter(
        (key) => (searchFilters[key]?.length ?? 0) > 0
    );

    return (
        <SearchFilterWrapper
            title="Data issues"
            selectedCount={activeKeys.length}
            onRemove={() => removeFilter(activeKeys)}
        >
            <div className="dropdown-content">
                {DATA_ISSUE_OPTIONS.map(({ category, options }) => (
                    <Fragment key={category}>
                        <p className="dropdown-category-title">{category}</p>
                        {options.map(({ key, title }) => {
                            const inputId = `${key}-${title}`;

                            return (
                                <div className="dropdown-item" key={key}>
                                    <input
                                        type="checkbox"
                                        id={inputId}
                                        checked={activeKeys.includes(key)}
                                        onChange={() => toggleMultiFilter(key, 'false')}
                                    />
                                    <label htmlFor={inputId} className="dropdown-filter-label">
                                        <span className="dropdown-filter-key">{title}</span>
                                    </label>
                                </div>
                            );
                        })}
                    </Fragment>
                ))}
            </div>
        </SearchFilterWrapper>
    );
};