import React from 'react';
import { BookType } from '../types';
import Button from './Button';
import { Link } from 'react-router-dom';

interface BookSelectionProps {
  className?: string;
}

const BookSelection: React.FC<BookSelectionProps> = ({ className }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${className}`}>
      {Object.values(BookType).map((book) => (
        <Link to={`/book/${book}`} key={book}>
          <Button fullWidth variant="secondary" size="lg" className="h-24 md:h-32 text-xl">
            {book}
          </Button>
        </Link>
      ))}
    </div>
  );
};

export default BookSelection;