export interface Bookmark {
  id: number;
  title: string;
  url: string;
  description?: string;
  tags: string;
  category: string;
  createdAt: string;
  isFavorite: boolean;
}

export interface CreateBookmarkDto {
  title: string;
  url: string;
  description?: string;
  tags: string;
  category: string;
  isFavorite: boolean;
}

export interface ViewBookmarkDto {
  title: string;
  url: string;
  description?: string;
  tags: string;
  category: string;
}