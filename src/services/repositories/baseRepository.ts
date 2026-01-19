import { LocalDB } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';

export const createRepository = <T>(key: keyof LocalDB) => {
  return {
    list: (): T[] => {
      const db = useAppStore.getState().db;
      return (db[key] as T[]) ?? [];
    },
    add: (item: T): void => {
      const db = useAppStore.getState().db;
      const updated = { ...db, [key]: [...(db[key] as T[]), item] };
      useAppStore.getState().updateDb(updated);
    },
    update: (id: string, update: Partial<T> & { id: string }): void => {
      const db = useAppStore.getState().db;
      const updatedList = (db[key] as T[]).map((entry: T & { id: string }) =>
        entry.id === id ? { ...entry, ...update } : entry
      );
      const updatedDb = { ...db, [key]: updatedList };
      useAppStore.getState().updateDb(updatedDb);
    },
    remove: (id: string): void => {
      const db = useAppStore.getState().db;
      const updatedList = (db[key] as T[]).filter((entry: T & { id: string }) => entry.id !== id);
      const updatedDb = { ...db, [key]: updatedList };
      useAppStore.getState().updateDb(updatedDb);
    }
  };
};
