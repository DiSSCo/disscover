/* Import components */
import { CustomRadioButton } from 'components/CustomComponents/CustomRadioButton/CustomRadioButton';
import { SearchFilterWrapper } from './SearchFilterWrapper';

/* Import hooks */
import { useSearchFilters } from 'hooks/useSearchFilters';

/* Import types */
import { FilterKey } from 'types/searchFilterTypes';

/* Props */
type BooleanSearchFilterProps = {
    filter: { key: FilterKey; title: string };
    options?: { option: string, description: string, value: string}[]
};

export const BooleanSearchFilter = ({ filter, options }: BooleanSearchFilterProps) => {
    /* Hooks */
    const { searchFilters, setSingleFilter } = useSearchFilters();

    /* Base variables */
    const selectedValues = searchFilters[filter.key] ?? []; /* Contains the selectedValues at any point */

    return (
        <SearchFilterWrapper
            filterKey={filter.key}
            title={filter.title}
        >
                <div className="dropdown-content">
                    {options?.map((option) => {
                        const inputId = `${filter.key}-${option.value}`;

                        return (
                            <CustomRadioButton
                                key={inputId}
                                onChangeHandler={() => setSingleFilter(filter.key, option.value)}
                                checked={selectedValues.includes(option.value)}
                                option={option}
                                name={filter.key}
                                inputId={inputId}
                                active={selectedValues.includes(option.value)}
                            ></CustomRadioButton>
                        );
                    })}
                </div>
        </SearchFilterWrapper>
    );
};
