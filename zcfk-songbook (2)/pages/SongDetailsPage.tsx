import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Song, BookType } from '../types';
import { storageService } from '../services/storageService';
import Button from '../components/Button';
// No longer directly using romanToArabic here for article title,
// as the bylawData.ts now provides arabic numbers in the `number` and `title` fields.

const MIN_FONT_SIZE = 14;
const MAX_FONT_SIZE = 36;
const FONT_SIZE_STEP = 2;

const SongDetailsPage: React.FC = () => {
  const { songId } = useParams<{ songId: string }>();
  const navigate = useNavigate();
  const [song, setSong] = useState<Song | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [fontSize, setFontSize] = useState(() => {
    const savedFontSize = localStorage.getItem('fontSize');
    return savedFontSize ? parseInt(savedFontSize, 10) : 18;
  });
  const [bookSongs, setBookSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shareMessage, setShareMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchSongDetails = useCallback(async () => {
    if (!songId) {
      setError('Song ID is missing.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const fetchedSong = await storageService.getSongById(songId);
      if (!fetchedSong) {
        setError('Song not found.');
        setLoading(false);
        return;
      }
      setSong(fetchedSong);

      const favorited = await storageService.isSongFavorited(songId);
      setIsFavorite(favorited);

      await storageService.addRecentView(songId);

      // Fetch all songs for the current book to enable navigation
      const allSongsInBook = await storageService.getSongsByBook(fetchedSong.book);
      setBookSongs(allSongsInBook);

    } catch (err) {
      console.error('Failed to fetch song details:', err);
      setError('Failed to load song details. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [songId]);

  useEffect(() => {
    fetchSongDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [songId]);

  // Persist font size
  useEffect(() => {
    localStorage.setItem('fontSize', fontSize.toString());
  }, [fontSize]);

  const handleToggleFavorite = useCallback(async () => {
    if (!songId) return;
    try {
      if (isFavorite) {
        await storageService.removeFavorite(songId);
      } else {
        await storageService.addFavorite(songId);
      }
      setIsFavorite(!isFavorite);
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
      // Optionally show a toast notification
    }
  }, [songId, isFavorite]);

  const handleShare = useCallback(async () => {
    if (!song) return;

    const shareData = {
      title: `${song.number}. ${song.title} (${song.book})`,
      text: song.content,
      url: window.location.href, // Share the current URL of the song
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareMessage({ type: 'success', text: 'Song shared successfully!' });
      } else {
        // Fallback for browsers that don't support Web Share API
        await navigator.clipboard.writeText(`${shareData.title}\n\n${shareData.text}\n\nRead more at: ${shareData.url}`);
        setShareMessage({ type: 'success', text: 'Song details copied to clipboard!' });
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') { // AbortError means user cancelled share, which isn't an actual error
        console.error('Failed to share/copy song:', err);
        setShareMessage({ type: 'error', text: `Failed to share: ${err.message || 'An unknown error occurred.'}` });
      }
    } finally {
      setTimeout(() => setShareMessage(null), 3000); // Clear message after 3 seconds
    }
  }, [song]);

  const changeFontSize = useCallback((step: number) => {
    setFontSize((prevSize) => {
      const newSize = prevSize + step;
      return Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, newSize));
    });
  }, []);

  const handleNavigateSong = useCallback((direction: 'prev' | 'next') => {
    if (!song) return;

    const currentIndex = bookSongs.findIndex(s => s.id === song.id);
    if (currentIndex === -1) return; // Should not happen if bookSongs is correctly loaded

    let nextSong: Song | undefined;
    if (direction === 'prev' && currentIndex > 0) {
      nextSong = bookSongs[currentIndex - 1];
    } else if (direction === 'next' && currentIndex < bookSongs.length - 1) {
      nextSong = bookSongs[currentIndex + 1];
    }

    if (nextSong) {
      navigate(`/song/${nextSong.id}`);
    }
  }, [song, bookSongs, navigate]);

  if (loading) {
    return <p className="text-center text-gray-500 dark:text-gray-400 p-4">Loading song...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 p-4">{error}</p>;
  }

  if (!song) {
    return <p className="text-center text-gray-500 dark:text-gray-400 p-4">Song data not available.</p>;
  }

  const isFirstSong = bookSongs.findIndex(s => s.id === song.id) === 0;
  const isLastSong = bookSongs.findIndex(s => s.id === song.id) === bookSongs.length - 1;

  // Function to process content for bolding (for general song lyrics)
  const processContentForBolding = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  };

  // Function to format Bylaw content with hierarchical structure for a single article
  const formatBylawContent = (text: string): React.ReactNode[] => {
    const lines = text.split('\n');
    const renderedBlocks: React.ReactNode[] = [];
    let currentParagraphLines: string[] = [];

    const renderParagraph = (lines: string[], key: number, extraClasses: string = '') => {
      if (lines.length === 0) return null;
      const content = lines.join('\n');
      return (
        <p
          key={`p-${key}`}
          className={`mb-2 whitespace-pre-wrap text-gray-800 dark:text-gray-100 ${extraClasses}`}
          dangerouslySetInnerHTML={{ __html: processContentForBolding(content) }}
        />
      );
    };

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();

      // No longer parsing [ARTICLE] here, as each song object is now one article.
      // The article title is already in song.title

      if (trimmedLine.startsWith('[TITLE_UNDER_ARTICLE]')) {
        if (currentParagraphLines.length > 0) {
          renderedBlocks.push(renderParagraph(currentParagraphLines, renderedBlocks.length));
          currentParagraphLines = [];
        }
        renderedBlocks.push(
          <p key={`h4-title-${index}`} className="text-xl md:text-2xl font-extrabold mt-8 mb-4 text-gray-900 dark:text-gray-50">
            {trimmedLine.replace('[TITLE_UNDER_ARTICLE] ', '')}
          </p>
        );
      } else if (trimmedLine.startsWith('[SECTION]')) {
        if (currentParagraphLines.length > 0) {
          renderedBlocks.push(renderParagraph(currentParagraphLines, renderedBlocks.length));
          currentParagraphLines = [];
        }
        renderedBlocks.push(
          <h3 key={`h3-${index}`} className="text-lg md:text-xl font-bold mt-6 mb-2 text-indigo-700 dark:text-indigo-300">
            {trimmedLine.replace('[SECTION] ', '')}
          </h3>
        );
      } else if (trimmedLine.startsWith('[CLAUSE]')) {
        if (currentParagraphLines.length > 0) {
          renderedBlocks.push(renderParagraph(currentParagraphLines, renderedBlocks.length));
          currentParagraphLines = [];
        }
        renderedBlocks.push(
          <p key={`h4-clause-${index}`} className="text-base md:text-lg font-semibold mt-3 mb-1 pl-6 text-gray-800 dark:text-gray-100">
            <span dangerouslySetInnerHTML={{ __html: processContentForBolding(trimmedLine.replace('[CLAUSE] ', '')) }} />
          </p>
        );
      } else if (trimmedLine.startsWith('[SUBCLAUSE]')) {
        if (currentParagraphLines.length > 0) {
          renderedBlocks.push(renderParagraph(currentParagraphLines, renderedBlocks.length));
          currentParagraphLines = [];
        }
        renderedBlocks.push(
          <p key={`h5-subclause-${index}`} className="text-sm md:text-base font-medium mt-2 mb-0.5 pl-10 text-gray-700 dark:text-gray-200">
            <span dangerouslySetInnerHTML={{ __html: processContentForBolding(trimmedLine.replace('[SUBCLAUSE] ', '')) }} />
          </p>
        );
      }
      else if (trimmedLine === '') { // Treat explicit blank lines as paragraph breaks for regular text
        if (currentParagraphLines.length > 0) {
          renderedBlocks.push(renderParagraph(currentParagraphLines, renderedBlocks.length));
          currentParagraphLines = [];
        }
        renderedBlocks.push(<br key={`br-${index}`} className="my-1" />); // Add a non-breaking space for visual separation
      } else {
        // Collect lines for a regular paragraph
        currentParagraphLines.push(line);
      }
    });

    // Render any remaining paragraph lines
    if (currentParagraphLines.length > 0) {
      renderedBlocks.push(renderParagraph(currentParagraphLines, renderedBlocks.length));
    }

    return renderedBlocks;
  };

  return (
    <div className="container mx-auto p-4 flex flex-col min-h-[calc(100vh-80px)]">
      <div className="flex items-center mb-4 sticky top-[80px] z-10 bg-white dark:bg-gray-800 pb-4 -mx-4 px-4 transition-colors duration-300 shadow-sm">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="flex items-center p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="sr-only">Back to Home</span>
        </Button>
        <div className="flex-grow"></div> {/* Spacer to center other buttons if needed */}
        <Button
          onClick={handleToggleFavorite}
          variant="ghost"
          size="sm"
          className="flex items-center p-2 rounded-full text-yellow-500"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.929 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.929 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
            </svg>
          )}
        </Button>
        <Button
          onClick={handleShare}
          variant="ghost"
          size="sm"
          className="flex items-center p-2 rounded-full text-gray-600 dark:text-gray-300"
          aria-label="Share song"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.516 3.999a2.997 2.997 0 002.825 0m-8.981-6.683L15.499 7.34a2.997 2.997 0 012.825 0M8.684 13.342h-.828c-1.104 0-2-.896-2-2V9.5c0-.552.448-1 1-1h.5v-1a1 1 0 011-1h3c.552 0 1 .448 1 1v1h.5c.552 0 1 .448 1 1V12a1 1 0 01-1 1h-.828m0 0l-2.316 1.704a2.997 2.997 0 00-.316 4.34m0-4.34a3 3 0 110 4.34m0 0H7.5c-1.104 0-2-.896-2-2V13c0-.552.448-1 1-1h.5v-1a1 1 0 011-1h3c.552 0 1 .448 1 1v1h.5c.552 0 1 .448 1 1V13a1 1 0 01-1 1h-.828" />
          </svg>
          <span className="sr-only">Share</span>
        </Button>
      </div>

      {shareMessage && (
        <div
          className={`p-3 rounded-md text-sm mb-4 ${
            shareMessage.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
            'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
          }`}
          role={shareMessage.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {shareMessage.text}
        </div>
      )}

      <div className="flex-grow bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-4 transition-colors duration-300 overflow-y-auto">
        <div
          className="font-sans text-gray-800 dark:text-gray-100 leading-relaxed"
          style={{ fontSize: `${fontSize}px` }}
        >
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {song.number}. {song.title}
          </h1>
          {song.book === BookType.BYLAW ? (
            formatBylawContent(song.content)
          ) : (
            song.content
              .split(/\n\s*\n+/) // Split by one or more blank lines (including whitespace)
              .filter(block => block.trim() !== '') // Filter out empty blocks
              .map((paragraphBlock, blockIndex) => (
                <p
                  key={blockIndex}
                  className="mb-8 last:mb-0 whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: processContentForBolding(paragraphBlock) }}
                />
              ))
          )}
        </div>
      </div>

      <div className="sticky bottom-0 z-10 bg-white dark:bg-gray-800 p-4 -mx-4 px-4 border-t border-gray-200 dark:border-gray-700 flex justify-around items-center flex-wrap gap-2 transition-colors duration-300 shadow-lg">
        <Button
          onClick={() => handleNavigateSong('prev')}
          disabled={isFirstSong}
          variant="secondary"
          size="sm"
          className="min-w-[80px]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Prev
        </Button>
        <div className="flex space-x-2">
          <Button
            onClick={() => changeFontSize(-FONT_SIZE_STEP)}
            disabled={fontSize <= MIN_FONT_SIZE}
            variant="secondary"
            size="sm"
            className="w-10 h-10 text-xl font-bold"
          >
            -
          </Button>
          <Button
            onClick={() => changeFontSize(FONT_SIZE_STEP)}
            disabled={fontSize >= MAX_FONT_SIZE}
            variant="secondary"
            size="sm"
            className="w-10 h-10 text-xl font-bold"
          >
            +
          </Button>
        </div>
        <Button
          onClick={() => handleNavigateSong('next')}
          disabled={isLastSong}
          variant="secondary"
          size="sm"
          className="min-w-[80px]"
        >
          Next
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Button>
      </div>
    </div>
  );
};

export default SongDetailsPage;