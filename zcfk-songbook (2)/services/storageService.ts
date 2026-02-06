import { addData, deleteData, getAllData, getData, updateData } from '../utils/dbUtils';
import { MAX_RECENT_VIEWS, STORE_FAVORITES, STORE_RECENT_VIEWS, STORE_SONGS } from '../constants';
import { BookType, Favorite, RecentView, Song } from '../types';
import { v4 as uuidv4 } from 'uuid'; // For generating unique IDs

export const storageService = {
  // --- Songs ---
  /**
   * Adds a new song to the database. If a song with the same book and number exists, it will be updated.
   * If `id` is not provided, a new one will be generated.
   * @returns A Promise that resolves with an object containing the processed Song and a status indicating if it was 'added', 'updated', or 'skipped' (if content was identical).
   */
  addOrUpdateSong: async (song: Omit<Song, 'id' | 'number'> & { id?: string; number?: number }): Promise<{ song: Song, status: 'added' | 'updated' | 'skipped' }> => {
    try {
      const allSongsInBook = await storageService.getSongsByBook(song.book);
      let processedSong: Song;
      let status: 'added' | 'updated' | 'skipped';

      // Determine the song number to use
      let songNumberToUse: number;
      if (song.number !== undefined && song.number !== null && !isNaN(song.number) && song.number > 0) {
          songNumberToUse = song.number;
      } else {
          // Auto-increment if no valid number is provided
          const maxExistingNumber = allSongsInBook.length > 0
              ? Math.max(...allSongsInBook.map(s => s.number))
              : 0;
          songNumberToUse = maxExistingNumber + 1;
      }

      // Check if a song with the same book and number already exists
      const existingByNumber = allSongsInBook.find(s => s.number === songNumberToUse);
      
      if (song.id) {
          // Case 1: An ID is provided, so we are attempting to update a specific song.
          const existingById = await getData<Song>(STORE_SONGS, song.id);

          if (existingById) {
              processedSong = { ...song, id: song.id, number: songNumberToUse } as Song;
              await updateData(STORE_SONGS, processedSong);
              status = 'updated';
              console.log(`Updated song ${song.book} - ${songNumberToUse} (ID: ${song.id})`);
          } else {
              // If ID doesn't exist, treat as adding a new song (but use the provided ID if possible).
              // If the book+number combination is a duplicate, IndexedDB will throw a ConstraintError.
              processedSong = { ...song, id: song.id, number: songNumberToUse } as Song;
              await addData(STORE_SONGS, processedSong);
              status = 'added';
              console.log(`Added new song (with provided ID) ${song.book} - ${songNumberToUse} (ID: ${song.id})`);
          }
      } else if (existingByNumber) {
          // Case 2: No ID provided, but a song with this book and number exists.
          // Check if content is identical; if so, skip. Otherwise, update.
          if (existingByNumber.title === song.title && existingByNumber.content === song.content) {
              status = 'skipped';
              processedSong = existingByNumber; // Return the existing song
              console.warn(`Song ${song.book} - ${songNumberToUse} already exists with identical content. Skipped.`);
          } else {
              processedSong = { ...song, id: existingByNumber.id, number: songNumberToUse } as Song; // Update existing
              await updateData(STORE_SONGS, processedSong);
              status = 'updated';
              console.log(`Updated existing song ${song.book} - ${songNumberToUse} (ID: ${existingByNumber.id}) with new content.`);
          }
      } else {
          // Case 3: No ID provided, and no existing song with this book and number. Add new.
          processedSong = { ...song, id: uuidv4(), number: songNumberToUse } as Song;
          await addData(STORE_SONGS, processedSong);
          status = 'added';
          console.log(`Added new song ${processedSong.book} - ${processedSong.number} (ID: ${processedSong.id})`);
      }

      return { song: processedSong, status };
    } catch (error: any) {
      if (error && error.name === 'ConstraintError') {
        // This usually means a unique index on book+number was violated.
        console.error(`ConstraintError: A song with book '${song.book}' and number '${song.number}' already exists and could not be handled gracefully.`);
        throw new Error(`Duplicate song number: ${song.number} in ${song.book}.`);
      }
      console.error('Error in addOrUpdateSong:', error);
      throw error;
    }
  },

  /**
   * Retrieves a song by its ID.
   * @param id The ID of the song.
   * @returns The Song object or undefined if not found.
   */
  getSongById: (id: string): Promise<Song | undefined> => {
    return getData<Song>(STORE_SONGS, id);
  },

  /**
   * Retrieves all songs.
   * @returns An array of all Song objects.
   */
  getAllSongs: (): Promise<Song[]> => {
    return getAllData<Song>(STORE_SONGS);
  },

  /**
   * Retrieves all songs for a specific book, sorted by song number.
   * @param book The BookType to filter by.
   * @returns An array of Song objects for the specified book.
   */
  getSongsByBook: async (book: BookType): Promise<Song[]> => {
    const allSongs = await getAllData<Song>(STORE_SONGS);
    return allSongs.filter(song => song.book === book).sort((a, b) => a.number - b.number);
  },

  /**
   * Deletes a song by its ID.
   * @param id The ID of the song to delete.
   */
  deleteSong: (id: string): Promise<void> => {
    return deleteData(STORE_SONGS, id);
  },

  /**
   * Deletes all songs belonging to a specific book type.
   * @param book The BookType for which to delete all songs.
   * @returns A Promise that resolves when all songs for the book are deleted.
   */
  deleteSongsByBook: async (book: BookType): Promise<void> => {
    try {
      const songsToDelete = await storageService.getSongsByBook(book);
      const deletePromises = songsToDelete.map(song => deleteData(STORE_SONGS, song.id));
      await Promise.all(deletePromises);
      console.log(`Deleted all songs for book: ${book}`);
    } catch (error) {
      console.error(`Error deleting songs for book ${book}:`, error);
      throw error;
    }
  },

  // --- Favorites ---
  /**
   * Adds a song to favorites.
   * @param songId The ID of the song to favorite.
   */
  addFavorite: async (songId: string): Promise<void> => {
    const favorite: Favorite = { songId };
    await addData(STORE_FAVORITES, favorite);
  },

  /**
   * Removes a song from favorites.
   * @param songId The ID of the song to unfavorite.
   */
  removeFavorite: (songId: string): Promise<void> => {
    return deleteData(STORE_FAVORITES, songId);
  },

  /**
   * Retrieves all favorited song IDs.
   * @returns An array of Favorite objects.
   */
  getFavorites: async (): Promise<Favorite[]> => {
    return getAllData<Favorite>(STORE_FAVORITES);
  },

  /**
   * Checks if a song is favorited.
   * @param songId The ID of the song to check.
   * @returns True if the song is favorited, false otherwise.
   */
  isSongFavorited: async (songId: string): Promise<boolean> => {
    const favorite = await getData<Favorite>(STORE_FAVORITES, songId);
    return !!favorite;
  },

  // --- Recent Views ---
  /**
   * Adds a song to recent views. Automatically manages the list size.
   * @param songId The ID of the song viewed.
   */
  addRecentView: async (songId: string): Promise<void> => {
    const recentView: RecentView = { songId, timestamp: Date.now() };
    await updateData(STORE_RECENT_VIEWS, recentView); // Use updateData to add/overwrite

    // Keep only the MAX_RECENT_VIEWS most recent entries
    const allRecentViews = await getAllData<RecentView>(STORE_RECENT_VIEWS);
    if (allRecentViews.length > MAX_RECENT_VIEWS) {
      allRecentViews.sort((a, b) => b.timestamp - a.timestamp); // Sort descending
      const oldestViews = allRecentViews.slice(MAX_RECENT_VIEWS);
      for (const view of oldestViews) {
        await deleteData(STORE_RECENT_VIEWS, view.songId);
      }
    }
  },

  /**
   * Retrieves all recent views, sorted by timestamp (most recent first).
   * @returns An array of RecentView objects.
   */
  getRecentViews: async (): Promise<RecentView[]> => {
    const recentViews = await getAllData<RecentView>(STORE_RECENT_VIEWS);
    return recentViews.sort((a, b) => b.timestamp - a.timestamp); // Most recent first
  },
};