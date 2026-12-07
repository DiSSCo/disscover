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

export const SearchHeader = () => {
    /* Hooks */
    const { copy, hasCopied } = useClipboard();
    const { searchFilters, clearAllFilters } = useSearchFilters();

    /* Base variables */
    const currentUrl = `${globalThis.location.origin}${location.pathname}${location.search}`;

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
                {/* Search Filters */}
                { SearchFilters.map((filter) => {
                    return (
                        <MultiSearchDropdownFilter
                            key={filter.key}
                            filter={{key: filter.key, title: filter.title}}
                            simpleFilter={filter.simpleFilter}
                        ></MultiSearchDropdownFilter>
                    )
                })}
                {/* Clear all active filters */}
                { Object.entries(searchFilters).length > 0 &&
                    <Button variant="ghost" onClick={clearAllFilters} className="clear-all-filters-btn">Clear all</Button>
                }
            </div>
        </header>
    )
}