const cache = new Map();
const inflight = new Map();
const STORAGE_PREFIX = "a2it:api:";

const DEFAULT_TTL = 5 * 60 * 1000;

function readStored(url) {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${url}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.time > 24 * 60 * 60 * 1000) return null;
    return parsed.value;
  } catch {
    return null;
  }
}

function writeStored(url, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${url}`,
      JSON.stringify({ time: Date.now(), value }),
    );
  } catch {}
}

export function cachedJson(url, { ttl = DEFAULT_TTL, force = false } = {}) {
  if (!force) {
    const stored = readStored(url);
    if (stored !== null) return Promise.resolve(stored);
  }

  const hit = cache.get(url);
  const fresh = hit && Date.now() - hit.time < ttl;

  if (!force && fresh) return Promise.resolve(hit.value);
  if (inflight.has(url)) return inflight.get(url);

  const request = fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      return response.json();
    })
    .then((value) => {
      cache.set(url, { value, time: Date.now() });
      writeStored(url, value);
      return value;
    })
    .catch((error) => {
      if (hit) return hit.value;
      throw error;
    })
    .finally(() => {
      inflight.delete(url);
    });

  inflight.set(url, request);
  return request;
}
