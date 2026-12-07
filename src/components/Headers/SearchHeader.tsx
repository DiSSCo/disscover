/* Import components */
import { Share2Icon } from "@radix-ui/react-icons"
import { Button } from "@radix-ui/themes";
import { TextSearchFilter } from "components/SearchFilters/TextSearchFilter";
import { MultiSearchDropdownFilter } from "components/SearchFilters/MultiSearchDropdownFilter";

/* Import hooks */
import { useClipboard } from "hooks/useClipboard";

/* Import styling */
import "./SearchHeader.scss";

/* Import utils */
import { SearchFilters } from "utils/SearchFilters";
import { useSearchFilters } from "hooks/useSearchFilters";
import { BooleanSearchFilter } from "components/SearchFilters/BooleanSearchFilter";

export const SearchHeader = () => {
    /* Hooks */
    const { copy, hasCopied } = useClipboard();
    const { searchFilters, clearAllFilters } = useSearchFilters();

    /* Base variables */
    const currentUrl = `${globalThis.location.origin}${location.pathname}${location.search}`;

    const renderSearchFilters = () => {
        return SearchFilters.map((filter) => {
            if (filter.searchFilter === 'Boolean') {
                return (
                    <BooleanSearchFilter
                        key={filter.key}
                        filter={{key: filter.key, title: filter.title}}
                        options={filter.options}
                    ></BooleanSearchFilter>
                )
            } else {
                return (
                    <MultiSearchDropdownFilter
                        key={filter.key}
                        filter={{key: filter.key, title: filter.title}}
                        simpleFilter={filter.simpleFilter}
                    ></MultiSearchDropdownFilter>
                )
            }
        })
    }

    return (
        <header>
            <div className="search-header-top-btns">
                {/* Text search filter */}
                <TextSearchFilter></TextSearchFilter>

                <div>
                    <Button variant="ghost" onClick={() => copy(currentUrl)}>
                        {hasCopied ? 'Copied!' : 'Share'}
                        <Share2Icon />
                    </Button>
                </div>
            </div>
            <div className="search-header-bottom-btns">
                {/* Render all search filters based on the function and the SearchFilters.ts file */}
                {renderSearchFilters()}

                {/* Clear all active filters */}
                { Object.entries(searchFilters).length > 0 &&
                    <Button variant="ghost" onClick={clearAllFilters} className="clear-all-filters-btn">Clear all</Button>
                }
            </div>
        </header>
    )
}