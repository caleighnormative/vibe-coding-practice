// Tiny localStorage wrapper. Safe on SSR and on first load (no key yet).
const PREFIX = 'vibe-platform:';

export function load(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('storage.load failed', key, err);
    return fallback;
  }
}

export function save(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (err) {
    console.warn('storage.save failed', key, err);
  }
}

export function remove(key) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(PREFIX + key);
}
