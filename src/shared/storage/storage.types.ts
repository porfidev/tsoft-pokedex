export interface KeyValueStorage {
  read(key: string): Promise<string | null>;
  write(key: string, value: string): Promise<void>;
}
export type CacheEntry = { value: unknown; savedAt: number };
