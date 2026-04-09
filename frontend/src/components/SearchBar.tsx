interface SearchBarProps {
    currentValue: string;
    onSearch: (newValue: string) => void;
}

function SearchBar({ currentValue, onSearch }: SearchBarProps) {
    return (
        <div>
            <input 
                type="text" 
                placeholder="Search for bookmarks..."
                value={currentValue}
                onChange={(e) => onSearch(e.target.value)}  />
        </div>
    )
}

export default SearchBar;