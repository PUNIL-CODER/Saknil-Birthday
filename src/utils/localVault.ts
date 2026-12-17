import { LevelId, MemoryMediaItem, PersonalNote } from '../types/saknil';
import { DEFAULT_GALLERY_ITEMS, DEFAULT_NOTES } from '../data/saknilContent';

const STORAGE_KEYS = {
  UNLOCKED_SESSION: 'saknil_session_unlocked',
  PASSCODE: 'saknil_local_passcode',
  LEVEL: 'saknil_current_level',
  MAX_LEVEL: 'saknil_max_level',
  ACHIEVEMENTS: 'saknil_achievements',
  OPENED_GIFTS: 'saknil_opened_gifts',
  NOTES: 'saknil_personal_notes',
};

const DB_NAME = 'saknil_local_vault';
const STORE_NAME = 'media_memories';

interface StoredMediaRecord {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  type: 'image' | 'video';
  blob: Blob;
}

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadCustomMediaItems(): Promise<MemoryMediaItem[]> {
  try {
    const db = await openMediaDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const records = (req.result as StoredMediaRecord[]) || [];
        const items: MemoryMediaItem[] = records.map((rec) => ({
          id: rec.id,
          title: rec.title,
          caption: rec.caption,
          dateLabel: rec.dateLabel,
          type: rec.type,
          src: URL.createObjectURL(rec.blob),
          isBuiltIn: false,
        }));
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveCustomMediaItem(
  file: File,
  title: string,
  caption: string
): Promise<MemoryMediaItem> {
  const id = `mem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const type: 'image' | 'video' = file.type.startsWith('video/') ? 'video' : 'image';
  const dateLabel = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const record: StoredMediaRecord = {
    id,
    title: title.trim() || 'Captured Moment',
    caption: caption.trim() || 'Saved privately in this local memory vault.',
    dateLabel,
    type,
    blob: file,
  };

  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Still return session URL if IndexedDB is restricted
  }

  return {
    id,
    title: record.title,
    caption: record.caption,
    dateLabel,
    type,
    src: URL.createObjectURL(file),
    isBuiltIn: false,
  };
}

export async function deleteCustomMediaItem(id: string): Promise<void> {
  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export function getInitialGallery(): MemoryMediaItem[] {
  return DEFAULT_GALLERY_ITEMS;
}

export function loadNotes(): PersonalNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (!raw) return DEFAULT_NOTES;
    const parsed = JSON.parse(raw) as PersonalNote[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_NOTES;
  } catch {
    return DEFAULT_NOTES;
  }
}

export function saveNotes(notes: PersonalNote[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  } catch {
    // Ignore storage error
  }
}

export function loadAchievements(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAchievements(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function loadOpenedGifts(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.OPENED_GIFTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOpenedGifts(ids: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.OPENED_GIFTS, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function loadSavedLevel(): { current: LevelId; maxReached: LevelId } {
  try {
    const current = Number(localStorage.getItem(STORAGE_KEYS.LEVEL) || '1');
    const maxReached = Number(localStorage.getItem(STORAGE_KEYS.MAX_LEVEL) || '1');
    const validCurrent = (current >= 1 && current <= 10 ? current : 1) as LevelId;
    const validMax = (maxReached >= 1 && maxReached <= 10 ? maxReached : 1) as LevelId;
    return { current: validCurrent, maxReached: validMax };
  } catch {
    return { current: 1, maxReached: 1 };
  }
}

export function saveLevelProgress(current: LevelId, maxReached: LevelId): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LEVEL, String(current));
    localStorage.setItem(STORAGE_KEYS.MAX_LEVEL, String(maxReached));
  } catch {
    // Ignore
  }
}

export function getCustomPasscode(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.PASSCODE);
  } catch {
    return null;
  }
}

export function setCustomPasscode(pass: string): void {
  try {
    const trimmed = pass.trim();
    if (trimmed) {
      localStorage.setItem(STORAGE_KEYS.PASSCODE, trimmed.toLowerCase());
    } else {
      localStorage.removeItem(STORAGE_KEYS.PASSCODE);
    }
  } catch {
    // Ignore
  }
}

export function isSessionUnlocked(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEYS.UNLOCKED_SESSION) === 'true';
  } catch {
    return false;
  }
}

export function setSessionUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      sessionStorage.setItem(STORAGE_KEYS.UNLOCKED_SESSION, 'true');
    } else {
      sessionStorage.removeItem(STORAGE_KEYS.UNLOCKED_SESSION);
    }
  } catch {
    // Ignore
  }
}

export function validatePasscode(input: string): { valid: boolean; isGulluEgg: boolean } {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return { valid: false, isGulluEgg: false };

  const custom = getCustomPasscode();
  const isGullu = normalized === 'gullu';
  const acceptedDefaults = ['1912', 'saknil', 'sakshi', 'gullu', '19 december', '19dec'];
  if (custom && normalized === custom) {
    return { valid: true, isGulluEgg: isGullu };
  }
  if (acceptedDefaults.includes(normalized)) {
    return { valid: true, isGulluEgg: isGullu };
  }
  return { valid: false, isGulluEgg: false };
}
