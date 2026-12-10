/* Import utils */
import { ALLOWED_FILTER_KEYS } from "utils/Constants";

export type FilterKey = (typeof ALLOWED_FILTER_KEYS)[number];
 
export interface SearchFilter {
        key: FilterKey,
        title: string,
        simpleFilter?: boolean,
        searchFilter?: 'Boolean' | 'MultiSearch' | 'Static',
        options?: { option: string, description: string, value: string }[]
}

export type DataIssueFilter = {
        key: FilterKey,
        title: string,
}

export interface DataIssueOptions {
        category: string,
        options: DataIssueFilter[]
}