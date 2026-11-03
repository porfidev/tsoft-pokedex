import type { KeyValueStorage } from './storage.types';

export const deviceStorage: KeyValueStorage = {
  async read(key) {
    return typeof localStorage === 'undefined'
      ? null
      : localStorage.getItem(key);
  },
  async write(key, value) {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  },
};
