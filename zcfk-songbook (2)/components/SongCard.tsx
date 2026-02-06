import React from 'react';
import { BookType } from '../types';
import { Link } from 'react-router-dom';

interface SongCardProps {
  id: string;
  number: number;
  title: string;
  book: BookType;
}

const SongCard: React.FC<SongCardProps> = ({ id, number, title, book }) => {
  return (
    <Link
      to={`/song/${id}`}
      className="block p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 ease-in-out cursor-pointer group"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
        {number}. {title}
      </h3>
    </Link>
  );
};

export default SongCard;