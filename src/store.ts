import { requireOptionalNativeModule } from 'expo';

type KvStore = {
  getItemSync: (key: string) => string | null;
  setItemSync: (key: string, value: string) => void;
};

let storage: KvStore | null = null;
if (requireOptionalNativeModule('ExpoSQLite')) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('expo-sqlite/kv-store') as { default?: KvStore; Storage?: KvStore };
    storage = mod.default ?? mod.Storage ?? null;
  } catch {
    storage = null;
  }
}

const memory = new Map<string, string>();

// Native: SQLite-backed key-value store when ExpoSQLite is linked; falls back to in-memory storage otherwise.
export const load = (key: string): string | null =>
  storage ? storage.getItemSync(key) : (memory.get(key) ?? null);

export const save = (key: string, value: string): void => {
  if (storage) {
    storage.setItemSync(key, value);
  } else {
    memory.set(key, value);
  }
};
