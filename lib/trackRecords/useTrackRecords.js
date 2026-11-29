"use client";

import { cachedFetchJson, useCachedData } from "@/lib/useCachedData";
import {
  defaultTrackRecords,
  normalizeTrackRecord,
} from "@/lib/api/trackRecords";

export function useTrackRecords() {
  const { data: records } = useCachedData(
    "track-records",
    async () => {
      const data = await cachedFetchJson(
        `${process.env.NEXT_PUBLIC_API_URL}/api/track-records`,
      );
      if (!Array.isArray(data.records) || data.records.length === 0) {
        return defaultTrackRecords();
      }
      return data.records.map(normalizeTrackRecord);
    },
    defaultTrackRecords(),
  );

  return records;
}
