const cache = new Map();
const inflight = new Map();

const DEFAULT_TTL = 5 * 60 * 1000;

export function cachedJson(url, { ttl = DEFAULT_TTL, force = false } = {}) {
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
