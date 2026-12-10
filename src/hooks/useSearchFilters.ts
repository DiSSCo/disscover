/* Import dependencies */
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

/* Import types */
import { SearchFilters } from "app/Types";
import { FilterKey } from "types/searchFilterTypes";

/* Import utils */
import { ALLOWED_FILTER_KEYS } from "utils/Constants";

export const useSearchFilters = () => {
    /* Initiate the react-router-dom hook that contains the searchParams */
    const [searchParams, setSearchParams] = useSearchParams();

    /* Clean search filters object with the allowed search filter keys, with useMemo to cache */
    const searchFilters: SearchFilters = useMemo(() => {
        const filters: SearchFilters = {};

        ALLOWED_FILTER_KEYS.forEach((key) => {
            /* Values of duplicated keys are added to one array, trimmed for empty spaces and checked on value, if empty ignored */
            const values = searchParams
                .getAll(key)
                .map((value) => value.trim())
                .filter(Boolean);

            if (values.length > 0) filters[key] = [...values];
        });

        return filters;
    }, [searchParams]);

    /* Returns a string that contains the search params in URLSearchParams format i.e. ?country=Belgium&country=France */
    const searchString = useMemo(() => {
        const params = new URLSearchParams();

        Object.entries(searchFilters).forEach(([key, values]) => {
            values.forEach((value) => params.append(key, value));
        });

        const queryString = params.toString();
        return queryString ? `?${queryString}` : "";
    }, [searchFilters]);

    /* Set or replace a single filter value */
    const setSingleFilter = (
        key: FilterKey,
        value: string,
        exclusiveKeys: FilterKey[] = []
    ) => {
        /* Create a mutable copy of params, because searchParams should not be mutated directly */
        const nextParams = new URLSearchParams(searchParams);
        const trimmed = value.trim();

        /* Delete mutually exclusive keys before setting new one */
        exclusiveKeys.forEach((exclusiveKey) => nextParams.delete(exclusiveKey));

        /* Check on value, if none, delete key entirely */
        if (trimmed) {
            nextParams.set(key, trimmed);
        } else {
            nextParams.delete(key);
        }

        setSearchParams(nextParams);
    };

    /* Toggle a multi-value filter */
    const toggleMultiFilter = (key: FilterKey, value: string) => {
        const nextParams = new URLSearchParams(searchParams);
        const existing = nextParams.getAll(key);

        if (existing.includes(value)) {
            nextParams.delete(key, value);
        } else {
            nextParams.append(key, value);
        }

        setSearchParams(nextParams);
    };

    /* Add multiple filter values at once and check on checked values*/
    const addMultiFilters = (key: FilterKey, values: string[]) => {
        setSearchParams((prevParams) => {
            const nextParams = new URLSearchParams(prevParams);
            const existing = new Set(nextParams.getAll(key));
    
            values.forEach((value) => {
                if (!existing.has(value)) {
                    nextParams.append(key, value);
                }
            });
    
            return nextParams;
        });
    };

    /* Remove a specific filter value or an entire filter key (for filter checkboxes), also accepts multiple keys */
    const removeFilter = (keys: FilterKey | FilterKey[], value?: string) => {
        setSearchParams((prevParams) => {
            const nextParams = new URLSearchParams(prevParams);
            const keyList = Array.isArray(keys) ? keys : [keys];
    
            keyList.forEach((key) => {
                if (value !== undefined) {
                    nextParams.delete(key, value);
                } else {
                    nextParams.delete(key);
                }
            });
    
            return nextParams;
        });
    };

    /* Clear all search filters, but not any other params that might be */
    const clearAllFilters = () => {
        const nextParams = new URLSearchParams(searchParams);
        ALLOWED_FILTER_KEYS.forEach((key) => nextParams.delete(key));
        setSearchParams(nextParams);
    };

    return {
        searchFilters,
        setSingleFilter,
        toggleMultiFilter,
        removeFilter,
        clearAllFilters,
        searchString,
        addMultiFilters
    };
};
