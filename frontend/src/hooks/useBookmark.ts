import { useEffect, useState } from "react";
import type { Bookmark, CreateBookmarkDto } from "../types/bookmark";

interface UseBookmarkResult {
    bookmarks: Bookmark[];
    isLoading: boolean;
    error: string | null;
    addBookmark: (bookmark: CreateBookmarkDto) => void;
}

const API_URL = 'http://localhost:5006/api/bookmarks';

function useBookmark(): UseBookmarkResult {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshTrigger, setRefreshTrigger] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                setBookmarks(data.map((b: Bookmark) => ({
                    ...b,
                    tags: b.tags ? (b.tags as unknown as string).split(',').map((t: string) => t.trim()) : []
                })));
            } catch {
                setError("Failed to load bookmarks");
            } finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }, [refreshTrigger]);

    function addBookmark(newBookmark: CreateBookmarkDto): void {
        async function postData(): Promise<void> {
            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newBookmark)
                });

                if (!response.ok)
                    throw new Error(`HTTP Post error ${response.status}`);

                setRefreshTrigger(prev => !prev);
            } catch {
                setError("Failed to post bookmark");
            }
        }
        postData();
    }

    return { bookmarks, isLoading, error, addBookmark };
}

export default useBookmark;
