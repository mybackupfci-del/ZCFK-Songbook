import React, { useCallback, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import BookSelection from '../components/BookSelection';
import RecentFavoritesList from '../components/RecentFavoritesList';
import FileUpload from '../components/FileUpload';
import { storageService } from '../services/storageService';
import { BookSongListItem, Song, BookType } from '../types';
import Button from '../components/Button';
import { zomiSongs } from '../data/zomiSongsData'; // Import the Zomi song data
import { englishSongs } from '../data/englishSongsData'; // Import the English song data
import { bylawData } from '../data/bylawData'; // Import the Bylaw data (now an array of articles)

const ZOMI_IMPORTED_FLAG = 'zomiSongsImported';
const ENGLISH_IMPORTED_FLAG = 'englishSongsImported';
const BYLAW_IMPORTED_FLAG = 'bylawDocumentsImported'; // New flag for Bylaw documents

const HomePage: React.FC = () => {
  const [recentSongs, setRecentSongs] = useState<BookSongListItem[]>([]);
  const [favoriteSongs, setFavoriteSongs] = useState<BookSongListItem[]>([]);
  const [searchResults, setSearchResults] = useState<BookSongListItem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [allSongs, setAllSongs] = useState<Song[]>([]);// To store all songs for searching
  const [isLoading, setIsLoading] = useState(true);
  const [isImportingZomi, setIsImportingZomi] = useState(false);
  const [isImportingEnglish, setIsImportingEnglish] = useState(false);
  const [isImportingBylaw, setIsImportingBylaw] = useState(false); // New state for Bylaw import
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);


  const fetchSongsAndLists = useCallback(async () => {
    setIsLoading(true);
    try {
      const allAppSongs = await storageService.getAllSongs();
      setAllSongs(allAppSongs);

      const recentViews = await storageService.getRecentViews();
      const recentSongDetails = await Promise.all(
        recentViews.map(async (rv) => {
          const song = await storageService.getSongById(rv.songId);
          return song ? { id: song.id, number: song.number, title: song.title, book: song.book } : null;
        })
      );
      setRecentSongs(recentSongDetails.filter(Boolean) as BookSongListItem[]);

      const favorites = await storageService.getFavorites();
      const favoriteSongDetails = await Promise.all(
        favorites.map(async (fav) => {
          const song = await storageService.getSongById(fav.songId);
          return song ? { id: song.id, number: song.number, title: song.title, book: song.book } : null;
        })
      );
      setFavoriteSongs(favoriteSongDetails.filter(Boolean) as BookSongListItem[]);
    } catch (error) {
      console.error('Failed to fetch songs or lists:', error);
      // Optionally display an error message to the user
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const importInitialSongs = async () => {
      let shouldFetch = false;

      // Import Zomi Songs
      const zomiImported = localStorage.getItem(ZOMI_IMPORTED_FLAG);
      if (!zomiImported) {
        setIsImportingZomi(true);
        console.log('Importing Zomi songs...');
        try {
          for (const songData of zomiSongs) {
            await storageService.addOrUpdateSong({ ...songData, book: BookType.ZOMI });
          }
          localStorage.setItem(ZOMI_IMPORTED_FLAG, 'true');
          console.log('Zomi songs imported successfully!');
          shouldFetch = true;
        } catch (error) {
          console.error('Error importing Zomi songs:', error);
        } finally {
          setIsImportingZomi(false);
        }
      }

      // Import English Songs
      const englishImported = localStorage.getItem(ENGLISH_IMPORTED_FLAG);
      if (!englishImported) {
        setIsImportingEnglish(true);
        console.log('Importing English songs...');
        try {
          for (const songData of englishSongs) {
            await storageService.addOrUpdateSong({ ...songData, book: BookType.ENGLISH });
          }
          localStorage.setItem(ENGLISH_IMPORTED_FLAG, 'true');
          console.log('English songs imported successfully!');
          shouldFetch = true;
        } catch (error) {
          console.error('Error importing English songs:', error);
        } finally {
          setIsImportingEnglish(false);
        }
      }

      // Import Bylaw Documents (now each article is a separate entry)
      const bylawImported = localStorage.getItem(BYLAW_IMPORTED_FLAG);
      if (!bylawImported) {
        setIsImportingBylaw(true);
        console.log('Importing Bylaw documents...');
        try {
          for (const docData of bylawData) { // bylawData is now an array of articles
            await storageService.addOrUpdateSong({ ...docData, book: BookType.BYLAW });
          }
          localStorage.setItem(BYLAW_IMPORTED_FLAG, 'true');
          console.log('Bylaw documents imported successfully!');
          shouldFetch = true;
        } catch (error) {
          console.error('Error importing Bylaw documents:', error);
        } finally {
          setIsImportingBylaw(false);
        }
      }

      if (shouldFetch) {
        fetchSongsAndLists(); // Refresh lists after any import attempt
      } else if (!zomiImported && !englishImported && !bylawImported) {
         // If neither was imported (i.e., this is the first load), ensure we fetch.
         // This can happen if the flags are not set, but no actual new data was imported (e.g. empty lists).
         // This check ensures fetchSongsAndLists is always called on initial load.
        fetchSongsAndLists();
      } else if (zomiImported || englishImported || bylawImported) {
        // If at least one book was already imported, just fetch without showing import messages
        fetchSongsAndLists();
      }
    };

    importInitialSongs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (!query) {
      setSearchResults([]);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const filtered = allSongs.filter(
      (song) =>
        song.number.toString().includes(lowerQuery) ||
        song.title.toLowerCase().includes(lowerQuery) ||
        song.content.toLowerCase().includes(lowerQuery)
    );
    setSearchResults(
      filtered.map((song) => ({ id: song.id, number: song.number, title: song.title, book: song.book }))
    );
  }, [allSongs]);

  const handleFileUploadSuccess = useCallback(() => {
    fetchSongsAndLists(); // Refresh lists after upload
    setShowFileUpload(false); // Hide upload section
  }, [fetchSongsAndLists]);

  const handleDeleteZomiSongs = useCallback(async () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ALL Zomi songs? This action cannot be undone.`
    );
    if (!confirmDelete) {
      return;
    }

    setIsLoading(true);
    setDeleteMessage(null);
    try {
      await storageService.deleteSongsByBook(BookType.ZOMI);
      localStorage.removeItem(ZOMI_IMPORTED_FLAG); // Reset flag for re-import or fresh start
      setDeleteMessage({ type: 'success', text: 'All Zomi songs deleted successfully. They will be re-imported on next app load.' });
      console.log('All Zomi songs deleted successfully.');
    } catch (error) {
      console.error('Error deleting Zomi songs:', error);
      setDeleteMessage({ type: 'error', text: `Failed to delete Zomi songs: ${error instanceof Error ? error.message : 'An unknown error occurred'}` });
    } finally {
      setIsLoading(false);
      fetchSongsAndLists(); // Refresh lists
    }
  }, [fetchSongsAndLists]);

  const handleDeleteEnglishSongs = useCallback(async () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ALL English songs? This action cannot be undone.`
    );
    if (!confirmDelete) {
      return;
    }

    setIsLoading(true);
    setDeleteMessage(null);
    try {
      await storageService.deleteSongsByBook(BookType.ENGLISH);
      localStorage.removeItem(ENGLISH_IMPORTED_FLAG); // Reset flag for re-import or fresh start
      setDeleteMessage({ type: 'success', text: 'All English songs deleted successfully. They will be re-imported on next app load.' });
      console.log('All English songs deleted successfully.');
    } catch (error) {
      console.error('Error deleting English songs:', error);
      setDeleteMessage({ type: 'error', text: `Failed to delete English songs: ${error instanceof Error ? error.message : 'An unknown error occurred'}` });
    } finally {
      setIsLoading(false);
      fetchSongsAndLists(); // Refresh lists
    }
  }, [fetchSongsAndLists]);

  const handleDeleteBylawDocuments = useCallback(async () => { // New handler for Bylaw documents
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ALL Bylaw documents? This action cannot be undone.`
    );
    if (!confirmDelete) {
      return;
    }

    setIsLoading(true);
    setDeleteMessage(null);
    try {
      await storageService.deleteSongsByBook(BookType.BYLAW);
      localStorage.removeItem(BYLAW_IMPORTED_FLAG); // Reset flag for re-import or fresh start
      setDeleteMessage({ type: 'success', text: 'All Bylaw documents deleted successfully. They will be re-imported on next app load.' });
      console.log('All Bylaw documents deleted successfully.');
    } catch (error) {
      console.error('Error deleting Bylaw documents:', error);
      setDeleteMessage({ type: 'error', text: `Failed to delete Bylaw documents: ${error instanceof Error ? error.message : 'An unknown error occurred'}` });
    } finally {
      setIsLoading(false);
      fetchSongsAndLists(); // Refresh lists
    }
  }, [fetchSongsAndLists]);


  if (isImportingZomi || isImportingEnglish || isImportingBylaw) {
    return (
      <div className="container mx-auto p-4 text-center">
        <p className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
          {isImportingZomi ? 'Loading Zomi songs...' : isImportingEnglish ? 'Loading English songs...' : 'Loading Bylaw documents...'}
        </p>
        <p className="text-gray-500 dark:text-gray-400 mt-2">This may take a moment. Please wait.</p>
        <div className="mt-4 animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100">Welcome to ZCFK Songbook</h1>

      <SearchBar onSearch={handleSearch} />

      {isLoading && <p className="text-center text-gray-500 dark:text-gray-400">Loading songs...</p>}

      {!isLoading && searchQuery && searchResults.length > 0 && (
        <RecentFavoritesList
          title={`Search Results for "${searchQuery}"`}
          songs={searchResults}
          emptyMessage="No songs found matching your search."
        />
      )}

      {!isLoading && searchQuery && searchResults.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">No songs found matching "{searchQuery}".</p>
      )}

      {!isLoading && !searchQuery && (
        <>
          <BookSelection className="mt-6" />

          <RecentFavoritesList
            title="Recent Views"
            songs={recentSongs}
            className="mt-6"
            emptyMessage="No recently viewed songs. Start reading!"
          />

          <RecentFavoritesList
            title="Favorites"
            songs={favoriteSongs}
            className="mt-6"
            emptyMessage="No favorite songs yet. Tap the star icon on a song to add it!"
          />

          <div className="flex justify-center mt-8">
            <Button
              onClick={() => setShowFileUpload(!showFileUpload)}
              variant="secondary"
              className="px-6 py-3 text-lg"
            >
              {showFileUpload ? 'Hide Data Management' : 'Manage Song Data'}
            </Button>
          </div>

          {showFileUpload && (
            <div className="space-y-4">
              <FileUpload onUploadSuccess={handleFileUploadSuccess} className="mt-6" />
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow space-y-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Danger Zone</h2>
                <Button
                  onClick={handleDeleteZomiSongs}
                  variant="danger"
                  fullWidth
                  disabled={isLoading}
                  className="mb-2"
                >
                  Delete All Zomi Songs
                </Button>
                <Button
                  onClick={handleDeleteEnglishSongs}
                  variant="danger"
                  fullWidth
                  disabled={isLoading}
                  className="mb-2"
                >
                  Delete All English Songs
                </Button>
                <Button
                  onClick={handleDeleteBylawDocuments}
                  variant="danger"
                  fullWidth
                  disabled={isLoading}
                >
                  Delete All Bylaw Documents
                </Button>
                {deleteMessage && (
                  <div
                    className={`p-3 rounded-md text-sm ${
                      deleteMessage.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                      'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                    }`}
                    role="alert"
                    aria-live="polite"
                  >
                    {deleteMessage.text}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;