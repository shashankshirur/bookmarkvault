import type { Bookmark } from "../types/bookmark";
import BookMarkCard from "./BookmarkCard";

interface BookmarkListProps {
    bookmarks: Bookmark[];
}

function BookmarkList( { bookmarks }: BookmarkListProps ) {
    return (
        <div>
            <h2> This is the list </h2>
            <div>
                { bookmarks.map(bookmark => {
                    return <BookMarkCard key={bookmark.id} bookmark={bookmark} />
                })}
            </div>
        </div>
    )
}

export default BookmarkList;