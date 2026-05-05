const memoryStore = new Map();

function hasLocalStorage() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return false;
    const key = "__bbags_storage_probe__";
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export const sharedStorage = {
  async get(key, shared = true) {
    if (typeof window !== "undefined" && window.storage?.get) {
      return window.storage.get(key, shared);
    }

    if (hasLocalStorage()) {
      const value = window.localStorage.getItem(key);
      return value === null ? null : { key, value };
    }

    return memoryStore.has(key) ? { key, value: memoryStore.get(key) } : null;
  },

  async set(key, value, shared = true) {
    if (typeof window !== "undefined" && window.storage?.set) {
      return window.storage.set(key, value, shared);
    }

    if (hasLocalStorage()) {
      window.localStorage.setItem(key, value);
      return { key, value };
    }

    memoryStore.set(key, value);
    return { key, value };
  },
};
