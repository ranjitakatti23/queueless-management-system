// Small helpers so the rest of the app never touches localStorage directly.
export const KEYS = {
  auth: 'queueless_auth',
  tokens: 'queueless_tokens_v2',
};

export const loadState = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const saveState = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be full or blocked – the app still works in memory.
  }
};
