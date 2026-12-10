/* Import utils */
import { ALLOWED_FILTER_KEYS } from "utils/Constants";

export type FilterKey = (typeof ALLOWED_FILTER_KEYS)[number];
 
export interface SearchFilter {
        key: FilterKey,
        title: string,
        simpleFilter?: boolean,
        searchFilter?: 'Boolean' | 'MultiSearch',
        options?: { option: string, description: string, value: string }[]
}