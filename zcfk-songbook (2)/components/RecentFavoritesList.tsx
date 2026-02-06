import React from 'react';
import { BookSongListItem } from '../types';
import SongCard from './SongCard';

interface RecentFavoritesListProps {
  title: string;
  songs: BookSongListItem[];
  className?: string;
  emptyMessage?: string;
}

const RecentFavoritesList: React.FC<RecentFavoritesListProps> = ({ title, songs, className, emptyMessage = 'No items yet.' }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow p-4 ${className}`}>
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">{title}</h2>
      {songs.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 italic">{emptyMessage}</p>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {songs.map((song) => (
            <SongCard key={song.id} id={song.id} number={song.number} title={song.title} book={song.book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentFavoritesList;
