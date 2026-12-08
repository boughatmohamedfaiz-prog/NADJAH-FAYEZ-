const DB_NAME = 'fayez_nadjah_anniversary_db';
const STORE_NAME = 'media';
const SONG_KEY = 'custom_song_blob';

interface StoredSongRecord {
  blob: Blob;
  fileName: string;
  savedAt: number;
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveSongToBrowser(file: File): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: StoredSongRecord = {
        blob: file,
        fileName: file.name,
        savedAt: Date.now(),
      };
      store.put(record, SONG_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore IndexedDB unavailability (e.g., private browsing restrictions)
  }
}

export async function loadSongFromBrowser(): Promise<{
  objectUrl: string;
  fileName: string;
} | null> {
  try {
    const db = await openMediaDb();
    const record = await new Promise<StoredSongRecord | undefined>(
      (resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(SONG_KEY);
        req.onsuccess = () => resolve(req.result as StoredSongRecord | undefined);
        req.onerror = () => reject(req.error);
      }
    );
    db.close();

    if (!record || !record.blob) return null;
    return {
      objectUrl: URL.createObjectURL(record.blob),
      fileName: record.fileName,
    };
  } catch {
    return null;
  }
}

export async function clearSavedSongFromBrowser(): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(SONG_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore
  }
}
