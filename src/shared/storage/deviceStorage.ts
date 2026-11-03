import { File, Paths } from 'expo-file-system';
import type { KeyValueStorage } from './storage.types';

export const deviceStorage: KeyValueStorage = {
  async read(key) {
    const file = new File(Paths.document, `${key}.json`);
    return file.exists ? file.text() : null;
  },
  async write(key, value) {
    const file = new File(Paths.document, `${key}.json`);
    file.write(value);
  },
};
