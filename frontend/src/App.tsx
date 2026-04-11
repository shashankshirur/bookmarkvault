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
      setSearchQuery(query);
  }

  const filteredBookmarks = bookmarks.filter(b =>                                             
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  ); 

  if (isLoading) return <div> loading... </div>

  if (error) return <div> {error} </div>

  return (
    <div className="bg-slate-900 min-h-screen">
      <header className="flex m-2 items-center justify-between px-8 border-slate-700 border-2 rounded-xl bg-slate-700">
        <h1 className="text-slate-100 text-3xl font-bold p-5"> 
          ⚡ Bookmark Vault                                    
        </h1>
        <div className="p-2 border-slate-700 border-r-2 rounded-xl w-2/5 my-5 bg-slate-600 text-slate-100">
          <SearchBar currentValue={searchQuery} onSearch={handlSearch} />
        </div>
      </header>

      <div className="flex m-2">
        <div className="w-3/5 m-2 p-5 rounded-2xl border-slate-700 border-2  bg-slate-700">
          <BookmarkList bookmarks={filteredBookmarks} />
        </div>
        <div className="w-2/5 p-5 m-2 rounded-2xl border-slate-700 border-24 bg-slate-700">
          <BookmarkForm onAddBookmark={addBookmark} />
        </div>
      </div>
    </div>
  )
}

export default App
