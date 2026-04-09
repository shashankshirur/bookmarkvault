import type { Bookmark } from "../types/bookmark";

interface BookmarkCardProps {
    bookmark: Bookmark;
}

function BookMarkCard({ bookmark }: BookmarkCardProps ) {
  return (
    <div>
      <h2> BookMarkCard </h2>
      <h3> { bookmark.title } </h3>
      <p>  { bookmark.url } </p>
      <p> { bookmark.description } </p>
      <p> { bookmark.tags.join(", ") } </p>
      <p> { bookmark.category } </p>
    </div>
  )
}

export default BookMarkCard