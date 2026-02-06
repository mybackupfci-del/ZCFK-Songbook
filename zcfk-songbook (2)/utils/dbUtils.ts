import { DB_NAME, DB_VERSION, STORE_FAVORITES, STORE_RECENT_VIEWS, STORE_SONGS } from '../constants';

/**
 * Opens an IndexedDB database and creates object stores if they don't exist.
 * @returns A Promise that resolves with the IDBDatabase instance.
 */
export const openDb = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_SONGS)) {
        const songsStore = db.createObjectStore(STORE_SONGS, { keyPath: 'id' });
        songsStore.createIndex('book_number_idx', ['book', 'number'], { unique: true });
        songsStore.createIndex('book_idx', 'book', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_RECENT_VIEWS)) {
        const recentViewsStore = db.createObjectStore(STORE_RECENT_VIEWS, { keyPath: 'songId' });
        recentViewsStore.createIndex('timestamp_idx', 'timestamp', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_FAVORITES)) {
        db.createObjectStore(STORE_FAVORITES, { keyPath: 'songId' });
      }
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };

    request.onerror = (event) => {
      console.error('IndexedDB error:', (event.target as IDBOpenDBRequest).error);
      reject('IndexedDB error');
    };
  });
};

/**
 * Adds data to an object store.
 * @param storeName The name of the object store.
 * @param data The data to add.
 * @returns A Promise that resolves when the data is added.
 */
export const addData = <T>(storeName: string, data: T): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await openDb();
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.add(data);

      request.onsuccess = () => resolve();
      request.onerror = (event) => {
        console.error(`Error adding data to ${storeName}:`, (event.target as IDBRequest).error);
        reject((event.target as IDBRequest).error);
      };
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Retrieves data from an object store by key.
 * @param storeName The name of the object store.
 * @param key The key of the data to retrieve.
 * @returns A Promise that resolves with the retrieved data, or undefined if not found.
 */
export const getData = <T>(storeName: string, key: IDBValidKey): Promise<T | undefined> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await openDb();
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(key);

      request.onsuccess = () => resolve(request.result as T | undefined);
      request.onerror = (event) => {
        console.error(`Error getting data from ${storeName}:`, (event.target as IDBRequest).error);
        reject((event.target as IDBRequest).error);
      };
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Retrieves all data from an object store.
 * @param storeName The name of the object store.
 * @returns A Promise that resolves with an array of all data.
 */
export const getAllData = <T>(storeName: string): Promise<T[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await openDb();
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result as T[]);
      request.onerror = (event) => {
        console.error(`Error getting all data from ${storeName}:`, (event.target as IDBRequest).error);
        reject((event.target as IDBRequest).error);
      };
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Updates data in an object store.
 * @param storeName The name of the object store.
 * @param data The data to update.
 * @returns A Promise that resolves when the data is updated.
 */
export const updateData = <T>(storeName: string, data: T): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await openDb();
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(data); // `put` updates if key exists, adds if not

      request.onsuccess = () => resolve();
      request.onerror = (event) => {
        console.error(`Error updating data in ${storeName}:`, (event.target as IDBRequest).error);
        reject((event.target as IDBRequest).error);
      };
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Deletes data from an object store by key.
 * @param storeName The name of the object store.
 * @param key The key of the data to delete.
 * @returns A Promise that resolves when the data is deleted.
 */
export const deleteData = (storeName: string, key: IDBValidKey): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await openDb();
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(key);

      request.onsuccess = () => resolve();
      request.onerror = (event) => {
        console.error(`Error deleting data from ${storeName}:`, (event.target as IDBRequest).error);
        reject((event.target as IDBRequest).error);
      };
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Clears all data from an object store.
 * @param storeName The name of the object store.
 * @returns A Promise that resolves when the store is cleared.
 */
export const clearStore = (storeName: string): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await openDb();
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = (event) => {
        console.error(`Error clearing store ${storeName}:`, (event.target as IDBRequest).error);
        reject((event.target as IDBRequest).error);
      };
    } catch (error) {
      reject(error);
    }
  });
};
