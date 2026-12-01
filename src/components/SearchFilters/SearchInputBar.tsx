type SearchInputBarProps = {
    value: string;
    setInputValue: (value: string) => void;
};

export const SearchInputBar = ({
    value,
    setInputValue,
}: SearchInputBarProps) => {
    return (
        <search>
            <input
                type="search"
                value={value}
                placeholder="Search..."
                className="form-input"
                onChange={(e) => setInputValue(e.target.value.toString())}
                aria-label="Search filter input bar to search for digital specimen"
            />
        </search>
    );
};