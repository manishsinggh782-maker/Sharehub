import type { SavedDesignProject } from '@/types/studio';

const DB_NAME = 'sharetara_studio_db';
const DB_VERSION = 1;
const STORE_PROJECTS = 'projects';
const FAVORITES_KEY = 'sharetara_favorite_templates';
const FALLBACK_PROJECTS_KEY = 'sharetara_saved_projects_fallback';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_PROJECTS)) {
        db.createObjectStore(STORE_PROJECTS, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function listSavedProjects(): Promise<SavedDesignProject[]> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PROJECTS, 'readonly');
      const store = tx.objectStore(STORE_PROJECTS);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result as SavedDesignProject[]) || [];
        rows.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(FALLBACK_PROJECTS_KEY);
      return raw ? (JSON.parse(raw) as SavedDesignProject[]) : [];
    } catch {
      return [];
    }
  }
}

export async function saveProjectLocally(project: SavedDesignProject): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PROJECTS, 'readwrite');
      tx.objectStore(STORE_PROJECTS).put(project);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    const existing = await listSavedProjects();
    const filtered = existing.filter((p) => p.id !== project.id);
    filtered.unshift(project);
    localStorage.setItem(FALLBACK_PROJECTS_KEY, JSON.stringify(filtered.slice(0, 20)));
  }
}

export async function deleteProjectLocally(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PROJECTS, 'readwrite');
      tx.objectStore(STORE_PROJECTS).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    const existing = await listSavedProjects();
    const filtered = existing.filter((p) => p.id !== id);
    localStorage.setItem(FALLBACK_PROJECTS_KEY, JSON.stringify(filtered));
  }
}

export function getFavoriteTemplateIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteTemplateId(id: string): string[] {
  const current = getFavoriteTemplateIds();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [id, ...current];
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}
