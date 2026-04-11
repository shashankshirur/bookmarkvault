import type { Bookmark } from "../types/bookmark";
import BookMarkCard from "./BookmarkCard";

interface BookmarkListProps {
    bookmarks: Bookmark[];
}

function BookmarkList( { bookmarks }: BookmarkListProps ) {
    return (
        <div>
            { bookmarks.map(bookmark => {
                return <BookMarkCard key={bookmark.id} bookmark={bookmark} />
            })}
        </div>
    )
}

export default BookmarkList;