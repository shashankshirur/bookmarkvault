import BookmarkForm from "./components/BookmarkForm";
import BookmarkList from "./components/BookmarkList";
import SearchBar from "./components/SearchBar";
import type { Bookmark, CreateBookmarkDto } from "./types/bookmark";
import { useState } from "react";

function App() {

  const [bookmarks, setBookmarks] = useState<Bookmark[]>([
    { id: 1, title: "Example Bookmark", url: "https://example.com", description: "This is an example bookmark", tags: ["example", "bookmark"], category: "general", createdAt: new Date().toISOString() },
    { id: 2, title: "Another Bookmark", url: "https://another.com", description: "This is another bookmark", tags: ["another", "bookmark"], category: "general", createdAt: new Date().toISOString() },
    { id: 3, title: "Third Bookmark", url: "https://third.com", description: "This is the third bookmark", tags: ["third", "bookmark"], category: "general", createdAt: new Date().toISOString() }
  ]);

  const [searchQuery, setSearchQuery] = useState<string>("");

  function handleAddBookmark(newBookmark: CreateBookmarkDto) : void {
      console.log("Adding new bookmark:", newBookmark);
      // Make a post API. request to backend to add the bookmark to the database
      // On successful response, update the bookmarks state to include the new bookmark
      setBookmarks([...bookmarks, { ...newBookmark, id: bookmarks.length+1, createdAt: new Date().toISOString() }]);
  }

  function handlSearch(query: string) : void {
      console.log("Searching for:", query);
      // Make a get API request to backend to search for bookmarks matching the query
      // On successful response, update the bookmarks state to show only the search
      setSearchQuery(query);
  }

  const filteredBookmarks = bookmarks.filter(b =>                                             
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  ); 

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
        <BookmarkForm onAddBookmark={handleAddBookmark} />
      </div>
    </div>
  )
}

export default App
