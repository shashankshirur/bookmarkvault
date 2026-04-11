import type { Bookmark } from "../types/bookmark";

interface BookmarkCardProps {
    bookmark: Bookmark;
}

function BookMarkCard({ bookmark }: BookmarkCardProps ) {
  console.log(typeof bookmark.tags, bookmark.tags)
  return (
    <div className="m-2 border-2 rounded-2xl p-2 text-center bg-slate-800">
      <h2 className="text-2xl text-slate-100"> { bookmark.title } </h2>
      <a href={bookmark.url} className="underline text-blue-400" >  { bookmark.url } </a>
      <p className="text-slate-400">  { bookmark.description } </p>
      <div className="flex flex-wrap gap-1 justify-center mt-1">
        {bookmark.tags.split(',').filter(t => t.trim()).map(tag => (     
          <span key={tag} className="text-xs bg-slate-700 text-blue-400 px-2 py-0.5 rounded-full">                                         
            {tag.trim()}                                                 
          </span>                                                        
        ))}                                          
      </div> 
    </div>
  )
}

export default BookMarkCard