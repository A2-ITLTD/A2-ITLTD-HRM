"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const PREFIX = "a2it:cache:v1:";
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useCachedData(key, fetcher, fallback) {
  const [data, setData] = useState(fallback);
  const [hasCache, setHasCache] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fetcherRef = useRef(fetcher);

  useIsomorphicLayoutEffect(() => {
    fetcherRef.current = fetcher;
    let active = true;
    let cached;

    try {
      const raw = window.localStorage.getItem(`${PREFIX}${key}`);
      if (raw) cached = JSON.parse(raw).v;
    } catch {}

    if (cached !== undefined && cached !== null) {
      setData(cached);
      setHasCache(true);
    } else {
      setLoading(true);
    }

    Promise.resolve(fetcherRef.current())
      .then((value) => {
        if (!active || value === undefined || value === null) return;
        setData(value);
        setHasCache(true);
        try {
          window.localStorage.setItem(
            `${PREFIX}${key}`,
            JSON.stringify({ t: Date.now(), v: value }),
          );
        } catch {}
      })
      .catch((fetchError) => {
        if (active) setError(fetchError?.message || "Unable to load data");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [key]);

  return { data, loading: loading && !hasCache, error };
}

export async function cachedFetchJson(url, options) {
  const response = await fetch(url, options);
  const contentType = response.headers.get("content-type") || "";
  if (!response.ok || !contentType.includes("application/json")) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}
