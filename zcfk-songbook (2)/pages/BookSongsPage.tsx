import React, { useCallback, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookType, BookSongListItem, Song } from '../types';
import { storageService } from '../services/storageService';
import SongCard from '../components/SongCard';
import Button from '../components/Button';

const BookSongsPage: React.FC = () => {
  const { bookType } = useParams<{ bookType: BookType }>();
  const [songs, setSongs] = useState<BookSongListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSongs = useCallback(async () => {
    if (!bookType || !Object.values(BookType).includes(bookType)) {
      setError('Invalid book type specified.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const allSongsInBook = await storageService.getSongsByBook(bookType);
      setSongs(allSongsInBook.map(song => ({
        id: song.id,
        number: song.number,
        title: song.title,
        book: song.book
      })));
    } catch (err) {
      console.error('Failed to fetch songs for book:', bookType, err);
      setError('Failed to load songs for this book. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [bookType]);

  useEffect(() => {
    fetchSongs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookType]);

  if (loading) {
    return <p className="text-center text-gray-500 dark:text-gray-400 p-4">Loading songs...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 p-4">{error}</p>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center mb-6">
        <Link to="/">
          <Button variant="ghost" size="sm" className="flex items-center p-2 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="sr-only">Back to Home</span>
          </Button>
        </Link>
        <h1 className="flex-grow text-2xl font-bold text-center text-gray-800 dark:text-gray-100">
          {bookType}
        </h1>
        <div className="w-10"></div> {/* Spacer to balance back button */}
      </div>

      {songs.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-8">No songs found in this book. You can upload new songs from the Home page.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {songs.map((song) => (
            <SongCard key={song.id} id={song.id} number={song.number} title={song.title} book={song.book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookSongsPage;