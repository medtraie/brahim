const DB_KEY = 'gst:v1:db';

export const storageService = {
  load<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  },
  save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key: string): void {
    localStorage.removeItem(key);
  },
  resetAll(): void {
    localStorage.removeItem(DB_KEY);
  },
  migrateSchema(version: number): void {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return;
    const db = JSON.parse(raw) as { version?: number };
    if (!db.version || db.version < version) {
      localStorage.setItem(DB_KEY, JSON.stringify({ ...db, version }));
    }
  }
};

export { DB_KEY };
