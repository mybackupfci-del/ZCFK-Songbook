// Enum for different book types
export enum BookType {
  ZOMI = 'Zomi',
  ENGLISH = 'English',
  BYLAW = 'Bylaw',
}

// Interface for a single song/document entry
export interface Song {
  id: string; // Unique ID across all songs (e.g., UUID)
  book: BookType;
  number: number; // Song number, unique within its book
  title: string;
  content: string; // Full lyrics or text
}

// Interface for a recent view entry
export interface RecentView {
  songId: string;
  timestamp: number; // Unix timestamp
}

// Interface for a favorite entry
export interface Favorite {
  songId: string;
}

// Interface for search results
export interface SearchResult {
  id: string;
  book: BookType;
  number: number;
  title: string;
  // Potentially add a snippet of content for search results
}

// Interface for props passed to the SongDisplay component
export interface SongDisplayProps {
  song: Song;
  isFavorite: boolean;
  onToggleFavorite: (songId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export interface BookSongListItem {
  id: string;
  number: number;
  title: string;
  book: BookType;
}

export type Theme = 'light' | 'dark';
