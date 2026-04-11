interface SearchBarProps {
    currentValue: string;
    onSearch: (newValue: string) => void;
}

function SearchBar({ currentValue, onSearch }: SearchBarProps) {
    return (
        <div >
            <input className="w-full h-full border-0 outline-0 text-white placeholder:text-slate-400  bg-transparent" 
                type="text" 
                placeholder="Search for bookmarks..."
                value={currentValue}
                onChange={(e) => onSearch(e.target.value)}  />
        </div>
    )
}

export default SearchBar;