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
    }}>
      <h2>Bookmark Form</h2>
      <input 
        type="text" 
        placeholder="Title" 
        value={newBookmark.title}
        onChange={(e) => setNewBookmark({ ...newBookmark, title: e.target.value })}
        />
      <input 
        type="text" 
        placeholder="URL" 
        value={newBookmark.url}
        onChange={(e) => setNewBookmark({ ...newBookmark, url: e.target.value }) }
        />
      <textarea 
        placeholder="Description"
        value={newBookmark.description}
        onChange={(e) => { setNewBookmark({ ...newBookmark, description: e.target.value }) }}
        ></textarea>
      <input 
        type="text" 
        placeholder="Tags (comma separated)" 
        value={newBookmark.tags}
        onChange={(e) => { setNewBookmark({ ...newBookmark, tags: e.target.value }) } }
        />
      <input 
        type="text" 
        placeholder="Category" 
        value={newBookmark.category} 
        onChange={(e) => setNewBookmark({ ...newBookmark, category: e.target.value }) } />

      <button type="submit"> Add Bookmark </button>
    </form>
  );
}

export default BookmarkForm;