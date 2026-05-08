export function loadFromStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Local storage can be unavailable in private browsing or embedded contexts.
  }
}

export function saveToCache(key, data, ttlMinutes = 15) {
  try {
    window.localStorage.setItem(key, JSON.stringify({
      data,
      expiry: Date.now() + ttlMinutes * 60000,
    }));
  } catch {
    // Ignore storage failures so live fetching can continue.
  }
}

export function getFromCache(key) {
  try {
    const value = window.localStorage.getItem(key);
    if (!value) return null;

    const cached = JSON.parse(value);
    if (!cached.expiry || cached.expiry <= Date.now()) {
      window.localStorage.removeItem(key);
      return null;
    }

    return cached.data;
  } catch {
    return null;
  }
}

export function clearCache(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage may be unavailable in some environments.
  }
}
