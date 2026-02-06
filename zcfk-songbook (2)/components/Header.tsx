import React from 'react';
import ThemeToggle from './ThemeToggle';
import { Link } from 'react-router-dom';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-white dark:bg-gray-800 shadow-md transition-colors duration-300">
      <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        {title}
      </Link>
      <ThemeToggle />
    </header>
  );
};

export default Header;