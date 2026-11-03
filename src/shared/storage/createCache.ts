import type { CacheEntry, KeyValueStorage } from './storage.types';

const KEY = 'pokedex-cache-v1';
const MAX_ENTRIES = 160;
export function createCache(storage: KeyValueStorage) {
  const entries = new Map<string, CacheEntry>();
  let initialization: Promise<void> | undefined;
  let writes: Promise<void> = Promise.resolve();
  async function hydrate() {
    initialization ??= (async () => {
      try {
        const raw = await storage.read(KEY);
        const parsed: unknown = raw ? JSON.parse(raw) : null;
        if (!Array.isArray(parsed)) return;
        for (const item of parsed.slice(-MAX_ENTRIES)) {
          if (
            Array.isArray(item) &&
            typeof item[0] === 'string' &&
            typeof item[1] === 'object' &&
            item[1] !== null &&
            typeof item[1].savedAt === 'number' &&
            Number.isFinite(item[1].savedAt) &&
            item[1].savedAt > 0 &&
            'value' in item[1]
          ) {
            entries.set(item[0], {
              savedAt: item[1].savedAt,
              value: item[1].value,
            });
          }
        }
      } catch {}
    })();
    await initialization;
  }
  return {
    async get(key: string) {
      await hydrate();
      return entries.get(key);
    },
    async set(key: string, value: unknown) {
      await hydrate();
      const entry = { value, savedAt: Date.now() };
      entries.delete(key);
      entries.set(key, entry);
      while (entries.size > MAX_ENTRIES) {
        const first = entries.keys().next().value;
        if (first !== undefined) entries.delete(first);
      }
      const snapshot = JSON.stringify([...entries]);
      writes = writes.then(() => storage.write(KEY, snapshot)).catch(() => {});
      await writes;
      return entry;
    },
  };
}
