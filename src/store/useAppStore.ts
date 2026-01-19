import { create } from 'zustand';
import { LocalDB, Settings } from '@/core/types';
import { DB_KEY, storageService } from '@/services/storage/storageService';
import { seedData } from '@/mock/seed';

interface AppState {
  db: LocalDB;
  settings: Settings;
  initialize: () => void;
  updateSettings: (settings: Settings) => void;
  updateDb: (db: LocalDB) => void;
}

const initialState = seedData;

export const useAppStore = create<AppState>((set, get) => ({
  db: initialState,
  settings: initialState.settings,
  initialize: () => {
    const stored = storageService.load<LocalDB>(DB_KEY);
    if (stored) {
      set({ db: stored, settings: stored.settings });
    } else {
      storageService.save(DB_KEY, initialState);
      set({ db: initialState, settings: initialState.settings });
    }
  },
  updateSettings: (settings) => {
    const db = { ...get().db, settings };
    storageService.save(DB_KEY, db);
    set({ settings, db });
  },
  updateDb: (db) => {
    storageService.save(DB_KEY, db);
    set({ db, settings: db.settings });
  }
}));
