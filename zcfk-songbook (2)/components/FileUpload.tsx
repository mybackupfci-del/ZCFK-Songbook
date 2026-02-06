import React, { useState, useCallback, useRef } from 'react';
import Button from './Button';
import { MAX_FILE_UPLOAD_SIZE_MB, MAX_SONGS_PER_UPLOAD } from '../constants';
import { storageService } from '../services/storageService';
import { BookType, Song } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface FileUploadProps {
  onUploadSuccess?: () => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUploadSuccess, className }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [bookType, setBookType] = useState<BookType>(BookType.ZOMI);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      if (file.size > MAX_FILE_UPLOAD_SIZE_MB * 1024 * 1024) {
        setMessage({ type: 'error', text: `File size exceeds ${MAX_FILE_UPLOAD_SIZE_MB}MB limit.` });
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = ''; // Clear file input
        return;
      }
      setSelectedFile(file);
      setMessage(null); // Clear previous message
    } else {
        setSelectedFile(null);
        setMessage(null); // Clear message if no file selected
    }
  }, []);

  const handleBookTypeChange = useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
    setBookType(event.target.value as BookType);
  }, []);

  // Song data structure for processing, allowing `id` and `number` to be optional temporarily
  type ProvisionalSong = Pick<Song, 'title' | 'content'> & { id?: string; number?: number };

  const processTextFile = async (text: string, filename: string): Promise<ProvisionalSong[]> => {
    const lines = text.split('\n');
    let songNumber: number | undefined;
    let songTitle: string | undefined;
    let contentStartLineIndex = 0; // Index of the first line of actual content

    // Find the first non-empty line to analyze as a potential header
    let firstHeaderLineIndex = -1;
    for (let i = 0; i < Math.min(lines.length, 5); i++) { // Check first few lines for a header
      if (lines[i].trim().length > 0) {
        firstHeaderLineIndex = i;
        break;
      }
    }

    if (firstHeaderLineIndex !== -1) {
      const headerCandidate = lines[firstHeaderLineIndex].trim();

      // Attempt to extract number and title from the header candidate
      // Pattern 1: "NUMBER. TITLE" or "NUMBER TITLE" (e.g., "1. Amazing Grace", "1 Holy Night")
      let match = headerCandidate.match(/^(\d+)\.?\s*(.+)$/);
      if (match) {
        songNumber = parseInt(match[1], 10);
        songTitle = match[2].trim();
        contentStartLineIndex = firstHeaderLineIndex + 1;
      } else {
        // Pattern 2: "No. NUMBER TITLE" (e.g., "No. 5 Holy, Holy, Holy")
        match = headerCandidate.match(/^(No\.?)\s*(\d+)\s*(.+)$/i);
        if (match) {
          songNumber = parseInt(match[2], 10);
          songTitle = match[3].trim();
          contentStartLineIndex = firstHeaderLineIndex + 1;
        } else {
          // If no number pattern matched, but the line is not just a number,
          // assume the whole line is the title.
          if (!/^\d+$/.test(headerCandidate)) {
            songTitle = headerCandidate;
            contentStartLineIndex = firstHeaderLineIndex + 1;
          } else {
            // If it's just a number (e.g., "1" as the only content on the first line),
            // take it as the number, and let title fallback or be empty.
            songNumber = parseInt(headerCandidate, 10);
            contentStartLineIndex = firstHeaderLineIndex + 1;
          }
        }
      }
    }

    // Fallback for title if not found or if it was just a number
    const finalTitle = songTitle || filename.replace(/\.(txt|json)$/i, '') || 'Untitled Song';

    // Reconstruct content, starting from the determined contentStartLineIndex
    const rawContentLines = lines.slice(contentStartLineIndex);
    const finalContent = rawContentLines.join('\n').trim();

    return [{
      id: uuidv4(),
      number: songNumber, // Can be undefined, storageService will handle auto-assignment
      title: finalTitle,
      content: finalContent || "No content provided.", // Ensure content is never empty
    }];
  };

  const processJsonFile = async (jsonString: string): Promise<{ songs: ProvisionalSong[], malformedItemCount: number }> => {
    let parsedData: any[];
    let malformedItemCount = 0;
    try {
      parsedData = JSON.parse(jsonString);
    } catch (e: any) {
      throw new Error(`Malformed JSON file: ${e.message}. Please ensure it is valid JSON.`);
    }

    if (!Array.isArray(parsedData)) {
      throw new Error('JSON file must contain an array of song objects. E.g., [{ "number": 1, "title": "Song 1", "content": "Lyrics" }]');
    }

    if (parsedData.length > MAX_SONGS_PER_UPLOAD) {
      throw new Error(`JSON file contains too many songs (${parsedData.length}). Max ${MAX_SONGS_PER_UPLOAD} allowed per upload.`);
    }

    const songsToReturn: ProvisionalSong[] = [];
    
    for (const item of parsedData) {
      // Basic validation for critical fields
      if (typeof item !== 'object' || item === null || !item.title || !item.content) {
        malformedItemCount++;
        console.warn('Skipping malformed song object in JSON (missing title or content):', item);
        continue;
      }

      // Validate song number, but don't stop processing if it's bad.
      // storageService will auto-assign if `number` is undefined or invalid.
      let songNumber: number | undefined;
      const parsedNumber = Number(item.number);
      if (!isNaN(parsedNumber) && parsedNumber > 0) {
          songNumber = parsedNumber;
      } else {
          // Only log a warning for invalid number if title/content are present
          console.warn(`Invalid or missing 'number' for song '${item.title}'. It will be auto-assigned.`);
      }

      songsToReturn.push({
        id: uuidv4(), // Provisional ID, may be replaced by storageService if updating existing
        number: songNumber,
        title: String(item.title),
        content: String(item.content),
      });
    }
    return { songs: songsToReturn, malformedItemCount };
  };

  const handleUpload = useCallback(async () => {
    if (!selectedFile) {
      setMessage({ type: 'error', text: 'Please select a file to upload.' });
      return;
    }

    setLoading(true);
    setMessage(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      // No need to store originalFileInputValue here, we'll clear it in finally block
      try {
        const fileContent = e.target?.result as string;
        let songsToImport: ProvisionalSong[] = [];
        let malformedJsonItemsSkipped = 0;

        if (selectedFile.type === 'application/json' || selectedFile.name.endsWith('.json')) {
          const { songs, malformedItemCount } = await processJsonFile(fileContent);
          songsToImport = songs;
          malformedJsonItemsSkipped = malformedItemCount;
        } else if (selectedFile.type === 'text/plain' || selectedFile.name.endsWith('.txt')) {
          songsToImport = await processTextFile(fileContent, selectedFile.name);
        } else {
          setMessage({ type: 'error', text: 'Unsupported file format. Please upload .json or .txt files.' });
          return; // Exit early after setting error
        }

        let addedCount = 0;
        let updatedCount = 0;
        let skippedIdenticalCount = 0;
        let failedToSaveCount = 0;

        for (const songData of songsToImport) {
          try {
            // Add bookType to the song object before passing to storageService
            const songWithBook = { ...songData, book: bookType };
            const result = await storageService.addOrUpdateSong(songWithBook);
            if (result.status === 'added') {
              addedCount++;
            } else if (result.status === 'updated') {
              updatedCount++;
            } else if (result.status === 'skipped') {
              skippedIdenticalCount++;
            }
          } catch (error) {
            console.error(`Error saving song '${songData.title || songData.number || "unknown"}' to database:`, error);
            failedToSaveCount++;
          }
        }

        let messageParts: string[] = [];
        if (addedCount > 0) messageParts.push(`Added ${addedCount} new song(s)`);
        if (updatedCount > 0) messageParts.push(`Updated ${updatedCount} existing song(s)`);
        if (skippedIdenticalCount > 0) messageParts.push(`Skipped ${skippedIdenticalCount} identical song(s)`);
        if (malformedJsonItemsSkipped > 0) messageParts.push(`${malformedJsonItemsSkipped} malformed item(s) in JSON were skipped`);
        if (failedToSaveCount > 0) messageParts.push(`${failedToSaveCount} song(s) failed to save to database`);

        if (messageParts.length > 0) {
            const finalMessage = messageParts.join('; ') + '.';
            if (failedToSaveCount > 0) {
                setMessage({ type: 'error', text: finalMessage });
            } else if (addedCount > 0 || updatedCount > 0) {
                setMessage({ type: 'success', text: finalMessage });
            } else {
                setMessage({ type: 'info', text: finalMessage });
            }
        } else {
            setMessage({ type: 'info', text: 'No songs were processed from the file.' });
        }

        if (onUploadSuccess) onUploadSuccess();
      } catch (error: any) {
        console.error('File upload failed:', error);
        setMessage({ type: 'error', text: `File processing failed: ${error.message || 'An unknown error occurred during file parsing.'}` });
      } finally {
        setSelectedFile(null); // Clear selected file after processing
        if (fileInputRef.current) fileInputRef.current.value = ''; // Clear file input visual
        setLoading(false);
      }
    };

    reader.onerror = () => {
      setMessage({ type: 'error', text: 'Failed to read file.' });
      setLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = ''; // Clear file input
    };

    reader.readAsText(selectedFile);
  }, [selectedFile, bookType, onUploadSuccess]);

  return (
    <div className={`p-4 bg-white dark:bg-gray-800 rounded-lg shadow space-y-4 ${className}`}>
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Upload Songs</h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm">
        Supports JSON (array of {'{ "number": N, "title": "...", "content": "..." }'} objects) and plain Text (.txt) files. Max {MAX_SONGS_PER_UPLOAD} songs per JSON upload, max {MAX_FILE_UPLOAD_SIZE_MB}MB file size.
      </p>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <select
          value={bookType}
          onChange={handleBookTypeChange}
          className="flex-grow p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
          aria-label="Select book type for upload"
        >
          {Object.values(BookType).map((book) => (
            <option key={book} value={book}>
              {book}
            </option>
          ))}
        </select>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,.txt"
          onChange={handleFileChange}
          className="flex-grow file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-500 file:text-white hover:file:bg-indigo-600 file:cursor-pointer transition duration-300 ease-in-out dark:file:bg-indigo-700 dark:hover:file:bg-indigo-600 dark:text-gray-100"
          aria-label="Upload JSON or text file"
        />
      </div>

      <Button
        onClick={handleUpload}
        disabled={!selectedFile || loading}
        fullWidth
        className="mt-4"
      >
        {loading ? 'Uploading...' : 'Upload Data'}
      </Button>

      {message && (
        <div
          className={`p-3 rounded-md text-sm ${
            message.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
            message.type === 'error' ? 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100' :
            'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100'
          }`}
          role={message.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {message.text}
        </div>
      )}
    </div>
  );
};

export default FileUpload;