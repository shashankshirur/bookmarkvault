import { useState } from "react";
import type { CreateBookmarkDto } from "../types/bookmark";

interface BookmarkFormProps {
    onAddBookmark: (bookmark: CreateBookmarkDto) => void;
}

function BookmarkForm( {onAddBookmark}: BookmarkFormProps) {

    const emptyForm : CreateBookmarkDto = {
        title: "",
        url: "",
        description: "",
        tags: "",
        category: "",
        isFavorite: false
    };

    const [newBookmark, setNewBookmark] = useState<CreateBookmarkDto>(emptyForm);

  return (
    <form onSubmit={(e) => { 
        e.preventDefault();
        onAddBookmark(newBookmark)     
        setNewBookmark(emptyForm);
    }} className="max-w-sm mx-auto">
      <input 
        type="text" 
        placeholder="Title" 
        value={newBookmark.title}
        onChange={(e) => setNewBookmark({ ...newBookmark, title: e.target.value })}
        className="mb-3 bg-slate-800 border border-slate-600 text-slate-100  placeholder:text-slate-400 rounded-lg w-full px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
      <input 
        type="text" 
        placeholder="URL" 
        value={newBookmark.url}
        onChange={(e) => setNewBookmark({ ...newBookmark, url: e.target.value }) }
        className="mb-3 bg-slate-800 border border-slate-600 text-slate-100    
  placeholder:text-slate-400 rounded-lg w-full px-3 py-2 
  text-sm focus:outline-none focus:border-blue-500"
        />
      <textarea 
        placeholder="Description"
        value={newBookmark.description}
        onChange={(e) => { setNewBookmark({ ...newBookmark, description: e.target.value }) }}
        className="mb-3 bg-slate-800 border border-slate-600 text-slate-100    
  placeholder:text-slate-400 rounded-lg w-full px-3 py-2 
  text-sm focus:outline-none focus:border-blue-500"
        ></textarea>
      <input 
        type="text" 
        placeholder="Tags (comma separated)" 
        value={newBookmark.tags}
        onChange={(e) => { setNewBookmark({ ...newBookmark, tags: e.target.value }) } }
        className="mb-3 bg-slate-800 border border-slate-600 text-slate-100    
  placeholder:text-slate-400 rounded-lg w-full px-3 py-2 
  text-sm focus:outline-none focus:border-blue-500"
        />
      <input 
        type="text" 
        placeholder="Category" 
        value={newBookmark.category} 
        onChange={(e) => setNewBookmark({ ...newBookmark, category: e.target.value }) } 
        className="mb-3 bg-slate-800 border border-slate-600 text-slate-100    
  placeholder:text-slate-400 rounded-lg w-full px-3 py-2 
  text-sm focus:outline-none focus:border-blue-500"
        />

      <button type="submit"
        className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white   
  font-medium rounded-lg px-4 py-2 text-sm"> 
        Save Bookmark 
      </button>
    </form>
  );
}

export default BookmarkForm;