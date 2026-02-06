import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import BookSongsPage from './pages/BookSongsPage';
import SongDetailsPage from './pages/SongDetailsPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col">
        <Header title="ZCFK Songbook" />
        <main className="flex-grow py-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/book/:bookType" element={<BookSongsPage />} />
            <Route path="/song/:songId" element={<SongDetailsPage />} />
            {/* Add a catch-all route for 404 if desired */}
            <Route path="*" element={
              <div className="text-center p-8 text-xl font-semibold">
                Page not found. <br />
                <a href="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">Go to Home</a>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;