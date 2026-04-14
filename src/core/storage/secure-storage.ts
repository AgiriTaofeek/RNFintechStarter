const memoryStore = new Map<string, string>();

// Placeholder adapter until MMKV/Keychain implementation is integrated.
export const secureStorage = {
  setItem(key: string, value: string) {
    memoryStore.set(key, value);
  },
  getItem(key: string) {
    return memoryStore.get(key) ?? null;
  },
  removeItem(key: string) {
    memoryStore.delete(key);
  },
  clear() {
    memoryStore.clear();
  },
};
