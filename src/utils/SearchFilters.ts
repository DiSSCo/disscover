import { SearchFilter } from "types/searchFilterTypes";

export const SearchFilters: SearchFilter[] = [
    {
        key: 'country', title: 'Country', simpleFilter: false
    },
    {
        key: 'typeStatus', title: 'Type status', simpleFilter: false
    },
    {
        key: 'organisationName', title: 'Organisation', simpleFilter: false
    },
    {
        key: 'sourceSystemName', title: 'Source System', simpleFilter: false
    },
    {
        key: 'license', title: 'License', simpleFilter: false
    },
    {
        key: 'topicDiscipline', title: 'Topic Discipline', simpleFilter: true
    },
    {
        key: 'hasMedia', title: 'Media', searchFilter: 'Boolean', options: [
            {
                option: 'Has Media',
                description: 'Selects all specimens that have one or more media files assigned to them',
                value: "true"
            },
            {
                option: 'Without Media',
                description: 'Selects all specimens that have no media assigned to them',
                value: "false"
            }
        ], simpleFilter: false
    },
    {
        key: 'livingOrPreserved', title: 'Living or Preserved', searchFilter: 'Boolean', options: [
            {
                option: 'Living',
                description: 'Selects all specimens that are living',
                value: "Living"
            },
            {
                option: 'Preserved',
                description: 'Selectes all specimens that are preserved',
                value: "Preserved"
            }
        ], simpleFilter: false
    },
    {
        key: 'missingData', title: 'Data Issues', searchFilter: 'Static'
    }
]