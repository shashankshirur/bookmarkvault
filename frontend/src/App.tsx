import BookmarkForm from "./components/BookmarkForm";
import BookmarkList from "./components/BookmarkList";
import SearchBar from "./components/SearchBar";
import useBookmark from "./hooks/useBookmark";
import { useState } from "react";

function App() {

  const [searchQuery, setSearchQuery] = useState<string>("");
  const { bookmarks, isLoading, error, addBookmark } = useBookmark();

  function handlSearch(query: string) : void {
      console.log("Searching for:", query);
      // Make a get API request to backend to search for bookmarks matching the query
      // On successful response, update the bookmarks state to show only the search
      setSearchQuery(query);
  }

  const filteredBookmarks = bookmarks.filter(b =>                                             
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  ); 

  if (isLoading) return <div> loading... </div>

  if (error) return <div> {error} </div>

  return (
    <div>
      <h1> Boookmark Vault </h1>
      <div>
        <SearchBar currentValue={searchQuery} onSearch={handlSearch} />
      </div>
      <div>
        <BookmarkList bookmarks={filteredBookmarks} />
      </div>

      <div>
        <BookmarkForm onAddBookmark={addBookmark} />
      </div>
    </div>
  )
}

export default App
