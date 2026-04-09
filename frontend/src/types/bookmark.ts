export interface Bookmark {
  id: number;
  title: string;
  url: string;
  description?: string;
  tags: string[];
  category: string;
  favicon?: string;
  createdAt: string;
}

export interface CreateBookmarkDto {
  title: string;
  url: string;
  description?: string;
  tags: string[];
  category: string;
  favicon?: string;
}

export interface ViewBookmarkDto {
  title: string;
  url: string;
  description?: string;
  tags: string[];
  category: string;
  favicon?: string;
}