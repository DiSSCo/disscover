import { SearchFilter } from "types/searchFilterTypes";

export const SearchFilters: SearchFilter[] = [
    {
        key: 'country', title: 'Country'
    },
    {
        key: 'typeStatus', title: 'Type status'
    },
    {
        key: 'organisationName', title: 'Organisation'
    },
    {
        key: 'sourceSystemName', title: 'Source System'
    },
    {
        key: 'license', title: 'License'
    },
    {
        key: 'topicDiscipline', title: 'Topic Discipline', simpleFilter: true
    },
    {
        key: 'hasMedia', title: 'Media', searchFilter: 'Boolean'
    }
]